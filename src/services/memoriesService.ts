import { authService } from './index';
import { idbGet, idbGetAll } from './local/indexedDb';
import { getHiddenVaultIdsSync, isIncognitoActive, isVideoHiddenByVaultSync } from './privacyVaultService';
import { DEFAULT_ACHIEVEMENTS } from './gamificationCatalog';
import {
  AchievementDoc,
  ClipDoc,
  Language,
  MemoriesFeedResult,
  MemoryDayGroup,
  MemoryItem,
  PrivateVaultDoc,
  UserAchievementDoc,
  VideoDoc,
} from '../types';
import { isValidTimeZone, getDefaultTimeZone } from './timeCapsuleService';
import { getActiveLanguage, lt, ltf } from '../i18n/langHelper';

export function getCalendarDateInTimeZone(
  ms: number,
  timezone: string
): { year: number; month: number; day: number; monthDayKey: string } {
  const tz = isValidTimeZone(timezone) ? timezone : 'UTC';
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: tz,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date(ms));

  let year = new Date(ms).getUTCFullYear();
  let month = new Date(ms).getUTCMonth() + 1;
  let day = new Date(ms).getUTCDate();
  for (const p of parts) {
    if (p.type === 'year') year = Number(p.value);
    if (p.type === 'month') month = Number(p.value);
    if (p.type === 'day') day = Number(p.value);
  }
  const mm = String(month).padStart(2, '0');
  const dd = String(day).padStart(2, '0');
  return { year, month, day, monthDayKey: `${mm}-${dd}` };
}

function isVideoVisibleForMemories(video: VideoDoc | null | undefined, hiddenVaultSet: Set<string>): boolean {
  if (!video) return false;
  if (hiddenVaultSet.has(video.id) || isVideoHiddenByVaultSync(video.id)) return false;
  if (video.visibility === 'private') return false;
  if ((video as any).isHidden || (video as any).status === 'removed' || video.moderationStatus === 'removed') return false;
  return true;
}

export async function getOnThisDayMemories(options?: {
  nowMs?: number;
  timezone?: string;
  uid?: string;
  language?: Language;
}): Promise<MemoriesFeedResult> {
  const user = authService.getCurrentUser();
  const uid = options?.uid || user?.id || 'guest';
  const lang: Language = options?.language || getActiveLanguage();
  const isEn = lang === 'en';
  const timezone = options?.timezone && isValidTimeZone(options.timezone)
    ? options.timezone
    : getDefaultTimeZone();
  const nowMs = options?.nowMs ?? Date.now();
  const targetDate = getCalendarDateInTimeZone(nowMs, timezone);
  const incognitoPaused = isIncognitoActive();

  const [allVideos, allHistory, allClips, allReactions, allUserAchievements, storedAchievements, vaultDoc] =
    await Promise.all([
      idbGetAll<VideoDoc>('videos').catch(() => []),
      idbGetAll<any>('history').catch(() => []),
      idbGetAll<ClipDoc>('clips').catch(() => []),
      idbGetAll<any>('reactions').catch(() => []),
      idbGetAll<UserAchievementDoc>('user_achievements').catch(() => []),
      idbGetAll<AchievementDoc>('achievement_definitions').catch(() => []),
      uid !== 'guest' ? idbGet<PrivateVaultDoc>('private_vault', uid).catch(() => null) : Promise.resolve(null),
    ]);

  const hiddenVaultSet = new Set<string>(getHiddenVaultIdsSync().videoIds);
  if (vaultDoc && vaultDoc.quickHide !== false) {
    (vaultDoc.videoIds || []).forEach((id) => hiddenVaultSet.add(id));
  }

  const videoMap = new Map<string, VideoDoc>(allVideos.map((v) => [v.id, v]));
  const achievementCatalogMap = new Map<string, AchievementDoc>();
  for (const a of DEFAULT_ACHIEVEMENTS) achievementCatalogMap.set(a.id, a);
  for (const a of storedAchievements) achievementCatalogMap.set(a.id, a);

  const items: MemoryItem[] = [];
  const seenKeys = new Set<string>();

  const pushUnique = (item: MemoryItem) => {
    const dedupKey = `${item.kind}_${item.year}_${item.videoId || item.clipId || item.achievementId || item.id}`;
    if (seenKeys.has(dedupKey)) return;
    seenKeys.add(dedupKey);
    items.push(item);
  };

  // 1. Watch history items (combine IDB + localStorage fallback, strictly skip incognito/vault/removed)
  const lsHistoryKey = `kurotube_watch_history_${uid}`;
  let lsHistory: any[] = [];
  if (typeof localStorage !== 'undefined') {
    try {
      const parsed = JSON.parse(localStorage.getItem(lsHistoryKey) || '[]');
      if (Array.isArray(parsed)) lsHistory = parsed;
    } catch {}
  }

  const combinedHistory = [
    ...allHistory.filter((h) => (h.uid ? h.uid === uid : uid === 'guest')),
    ...lsHistory,
  ];

  for (const h of combinedHistory) {
    if (h?.incognito === true || h?.isIncognito === true || h?.deleted === true) continue;
    const ts = Date.parse(h.watchedAt || h.updatedAt || '');
    if (!Number.isFinite(ts)) continue;
    const cal = getCalendarDateInTimeZone(ts, timezone);
    if (cal.monthDayKey !== targetDate.monthDayKey || cal.year >= targetDate.year) continue;
    const video = videoMap.get(h.videoId);
    if (!isVideoVisibleForMemories(video, hiddenVaultSet)) continue;

    const yearsAgo = targetDate.year - cal.year;
    pushUnique({
      id: `mem_hist_${cal.year}_${video!.id}`,
      kind: 'history',
      year: cal.year,
      occurredAt: new Date(ts).toISOString(),
      title: video!.title,
      subtitle: ltf(
        yearsAgo === 1 ? 'memoriesWatchedYearsAgoOne' : 'memoriesWatchedYearsAgoOther',
        '{channelName} • Ditonton {yearsAgo} tahun lalu',
        { channelName: video!.channelName, yearsAgo },
        lang
      ),
      thumbnailUrl: video!.thumbnailUrl,
      targetPath: `/watch/${video!.id}`,
      videoId: video!.id,
      badgeText: lt('Watch History', 'Riwayat Tonton', lang),
    });
  }

  // 2. Clips created or liked on this calendar day in prior years
  const likedClipMap = new Map<string, string>();
  for (const r of allReactions) {
    if (r.uid === uid && r.targetType === 'clip' && r.type === 'like' && r.targetId) {
      likedClipMap.set(r.targetId, r.createdAt || '');
    }
  }

  for (const clip of allClips) {
    if ((clip as any).isHidden || (clip as any).moderationStatus === 'removed') continue;
    const sourceVideo = videoMap.get(clip.videoId);
    if (!isVideoVisibleForMemories(sourceVideo, hiddenVaultSet)) continue;

    if (clip.creatorUid === uid) {
      const ts = Date.parse(clip.createdAt || '');
      if (Number.isFinite(ts)) {
        const cal = getCalendarDateInTimeZone(ts, timezone);
        if (cal.monthDayKey === targetDate.monthDayKey && cal.year < targetDate.year) {
          pushUnique({
            id: `mem_clip_created_${cal.year}_${clip.id}`,
            kind: 'clip_created',
            year: cal.year,
            occurredAt: clip.createdAt,
            title: clip.title,
            subtitle: ltf(
              'clipYouMadeFrom',
              'Klip buatanmu dari {videoTitle}',
              { videoTitle: clip.videoTitle },
              lang
            ),
            thumbnailUrl: sourceVideo!.thumbnailUrl,
            targetPath: `/clips/${clip.id}`,
            clipId: clip.id,
            videoId: clip.videoId,
            badgeText: lt('My Clip', 'Klip Saya', lang),
          });
        }
      }
    }

    const likedAt = likedClipMap.get(clip.id);
    if (likedAt && clip.creatorUid !== uid) {
      const ts = Date.parse(likedAt);
      if (Number.isFinite(ts)) {
        const cal = getCalendarDateInTimeZone(ts, timezone);
        if (cal.monthDayKey === targetDate.monthDayKey && cal.year < targetDate.year) {
          pushUnique({
            id: `mem_clip_liked_${cal.year}_${clip.id}`,
            kind: 'clip_liked',
            year: cal.year,
            occurredAt: likedAt,
            title: clip.title,
            subtitle: ltf(
              'favoriteClipFrom',
              'Klip favorit dari {videoTitle}',
              { videoTitle: clip.videoTitle },
              lang
            ),
            thumbnailUrl: sourceVideo!.thumbnailUrl,
            targetPath: `/clips/${clip.id}`,
            clipId: clip.id,
            videoId: clip.videoId,
            badgeText: lt('Liked Clip', 'Klip Disukai', lang),
          });
        }
      }
    }
  }

  // 3. Achievements unlocked on this calendar day in prior years
  for (const ua of allUserAchievements) {
    if (ua.uid !== uid || !ua.unlockedAt) continue;
    const ts = Date.parse(ua.unlockedAt);
    if (!Number.isFinite(ts)) continue;
    const cal = getCalendarDateInTimeZone(ts, timezone);
    if (cal.monthDayKey !== targetDate.monthDayKey || cal.year >= targetDate.year) continue;
    const def = achievementCatalogMap.get(ua.achievementId);
    if (!def) continue;

    pushUnique({
      id: `mem_ach_${cal.year}_${ua.achievementId}`,
      kind: 'achievement',
      year: cal.year,
      occurredAt: ua.unlockedAt,
      title: isEn ? def.title : def.titleId || def.title,
      subtitle: isEn ? def.description : def.descriptionId || def.description,
      targetPath: '/rewards',
      achievementId: ua.achievementId,
      badgeText: ltf('badgeExp', 'Lencana +{rewardExp} EXP', { rewardExp: def.rewardExp }, lang),
    });
  }

  // Group by year descending
  const groupMap = new Map<number, MemoryItem[]>();
  for (const item of items) {
    const arr = groupMap.get(item.year) || [];
    arr.push(item);
    groupMap.set(item.year, arr);
  }

  const groups: MemoryDayGroup[] = Array.from(groupMap.entries())
    .sort((a, b) => b[0] - a[0])
    .map(([year, groupItems]) => ({
      year,
      yearsAgo: Math.max(1, targetDate.year - year),
      items: groupItems.sort((a, b) => Date.parse(b.occurredAt) - Date.parse(a.occurredAt)),
    }));

  return {
    monthDayKey: targetDate.monthDayKey,
    timezone,
    incognitoPaused,
    totalItems: items.length,
    groups,
  };
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

async function loadMascotImage(src: string): Promise<HTMLImageElement | null> {
  if (typeof Image === 'undefined') return null;
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    const timer = setTimeout(() => resolve(null), 2000);
    img.onload = () => {
      clearTimeout(timer);
      resolve(img);
    };
    img.onerror = () => {
      clearTimeout(timer);
      resolve(null);
    };
    img.src = src;
  });
}

/**
 * Generates a shareable PNG blob card featuring KuroTube mascot (`./KuroCon_clean.png`),
 * year badge, and real memory highlights — ZERO keyboard emojis.
 */
export async function renderMemoryCardBlob(params: {
  group: MemoryDayGroup;
  monthDayLabel: string;
  displayName: string;
}): Promise<Blob> {
  if (typeof document === 'undefined') {
    throw new Error(lt('Canvas is unavailable in non-browser environment.', 'Canvas tidak tersedia di lingkungan non-browser.'));
  }
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext('2d');
  const activeLang = getActiveLanguage();
  if (!ctx) {
    throw new Error(
      lt('Failed to initialize 2D Canvas context.', 'Gagal menginisialisasi konteks Canvas 2D.', activeLang)
    );
  }

  // Background gradient
  const bgGrad = ctx.createLinearGradient(0, 0, 1080, 1350);
  bgGrad.addColorStop(0, '#020714');
  bgGrad.addColorStop(0.55, '#07152e');
  bgGrad.addColorStop(1, '#040a18');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, 1080, 1350);

  // Subtle decorative glow orbs
  ctx.fillStyle = 'rgba(56, 189, 248, 0.14)';
  ctx.beginPath();
  ctx.arc(890, 210, 240, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = 'rgba(37, 150, 190, 0.12)';
  ctx.beginPath();
  ctx.arc(170, 1140, 220, 0, Math.PI * 2);
  ctx.fill();

  // Outer card frame
  drawRoundedRect(ctx, 52, 52, 976, 1246, 40);
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
  ctx.lineWidth = 3;
  ctx.stroke();

  // Header brand & mascot
  const mascot = await loadMascotImage('./KuroCon_clean.png');
  if (mascot) {
    ctx.drawImage(mascot, 96, 94, 104, 104);
  } else {
    drawRoundedRect(ctx, 96, 94, 104, 104, 24);
    ctx.fillStyle = '#0e2444';
    ctx.fill();
    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 42px sans-serif';
    ctx.fillText('KT', 120, 162);
  }

  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 28px sans-serif';
  ctx.fillText('KUROTUBE MEMORIES', 224, 132);

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 44px sans-serif';
  ctx.fillText(
    ltf(
      params.group.yearsAgo === 1 ? 'memoriesYearsAgoGroupOne' : 'memoriesYearsAgoGroupOther',
      '{yearsAgo} Tahun Lalu ({year})',
      { yearsAgo: params.group.yearsAgo, year: params.group.year },
      activeLang
    ),
    224,
    186
  );

  // Date & Viewer pill
  drawRoundedRect(ctx, 96, 238, 888, 74, 20);
  ctx.fillStyle = 'rgba(15, 29, 54, 0.9)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.25)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#e2e8f0';
  ctx.font = 'bold 26px sans-serif';
  ctx.fillText(`${params.monthDayLabel}  •  @${params.displayName.slice(0, 28)}`, 124, 285);

  // Items list (up to 4 highlights)
  const visibleItems = params.group.items.slice(0, 4);
  let cursorY = 356;
  for (let i = 0; i < visibleItems.length; i++) {
    const item = visibleItems[i];
    drawRoundedRect(ctx, 96, cursorY, 888, 178, 26);
    ctx.fillStyle = 'rgba(13, 25, 48, 0.92)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.22)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Index badge
    drawRoundedRect(ctx, 128, cursorY + 30, 74, 42, 12);
    ctx.fillStyle = '#2596be';
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 22px sans-serif';
    ctx.fillText(`#0${i + 1}`, 144, cursorY + 59);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 22px sans-serif';
    ctx.fillText((item.badgeText || item.kind).toUpperCase(), 220, cursorY + 58);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 30px sans-serif';
    const safeTitle = item.title.length > 42 ? `${item.title.slice(0, 39)}...` : item.title;
    ctx.fillText(safeTitle, 128, cursorY + 108);

    ctx.fillStyle = '#94a3b8';
    ctx.font = '23px sans-serif';
    const safeSub = item.subtitle.length > 56 ? `${item.subtitle.slice(0, 53)}...` : item.subtitle;
    ctx.fillText(safeSub, 128, cursorY + 148);

    cursorY += 202;
  }

  // Footer
  ctx.fillStyle = '#64748b';
  ctx.font = '24px sans-serif';
  ctx.fillText(
    ltf(
      'totalMemoriesSavedOnKurotube',
      'Total {itemsCount} kenangan tercatat di KuroTube',
      { itemsCount: params.group.items.length },
      activeLang
    ),
    96,
    1228
  );
  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 24px sans-serif';
  ctx.fillText('kurotube.app', 840, 1228);

  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (!blob) {
        reject(
          new Error(lt('Failed to generate memory PNG.', 'Gagal membuat PNG memori.', activeLang))
        );
      } else {
        resolve(blob);
      }
    }, 'image/png');
  });
}
