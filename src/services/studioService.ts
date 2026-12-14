import { authService, dataService, storageService } from './index';
import { idbDeleteWhere, idbGetAll, idbPut } from './local/indexedDb';
import {
  ChannelDoc,
  ChapterDoc,
  CommentDoc,
  CommunityPostDoc,
  DanmakuDoc,
  EndScreenElement,
  MoodId,
  PlaylistDoc,
  PremiereChatDoc,
  SpriteSheetMeta,
  TrackAccessibilityRole,
  TrackDoc,
  VideoCardOverlay,
  VideoDoc,
  VideoQuality,
} from '../types';
import {
  buildFallbackCuesFromVideo,
  translateTextReal,
} from '../components/video/subtitleAndTranslate';
import { emitUploadNotificationForSubscribers, toVideoItem } from './videoService';
import { recordGamificationAction } from './gamificationService';
import { saveDynamicPost } from './socialService';
import { formatDurationSec, inferQualityFromDimensions, subtitleFileToVtt } from '../utils/mediaProcessor';
import { indexSubtitleTrack, removeSubtitleTrackFromIndex } from './subtitleSearchIndex';
import { parseLyricsContent } from './lyricsService';
import { triggerWebhookEvent } from './creatorApiService';
import { parseAndValidateSdhText } from './accessibilityTracksService';
import { getActiveLanguage, lt, ltf } from '../i18n/langHelper';
import { isSupportedLanguage } from '../i18n/localeRegistry';

function requireActiveNonBannedUser() {
  const user = authService.getCurrentUser();
  if (!user) throw new Error(lt('Please sign in first to access KuroTube Studio.', 'Masuk ke akun terlebih dahulu untuk mengakses KuroTube Studio.'));
  if (user.isBanned) {
    throw new Error(ltf("yourAccountIsCurrentlySuspendedSubmit", "Akun Anda sedang ditangguhkan ({value1}). Ajukan banding di tab Banding.", { value1: lt(user.bannedReason || 'Policy violation', user.bannedReason || 'Pelanggaran kebijakan') }));
  }
  return user;
}

export async function ensureCreatorChannel(): Promise<ChannelDoc> {
  const user = authService.getCurrentUser();
  if (!user) throw new Error(lt('User is not authenticated.', 'Pengguna tidak terautentikasi.'));
  const existing = await dataService.getDocument<ChannelDoc>('channels', user.id);
  if (existing) return existing;

  const now = new Date().toISOString();
  const created: ChannelDoc = {
    id: user.id,
    ownerUid: user.id,
    handle: `@${user.username}`,
    title: user.displayName || user.username,
    description: user.bio || lt('KuroTube creator channel.', 'Kanal kreator KuroTube.'),
    avatarUrl: user.avatarUrl || '',
    bannerUrl: user.bannerUrl || '',
    subscribersCount: 0,
    videosCount: 0,
    viewsCount: 0,
    verified: user.emailVerified || user.role === 'admin',
    links: user.links || [],
    isDemo: false,
    createdAt: now,
    updatedAt: now,
  };
  await dataService.setDocument('channels', created.id, created);
  return created;
}

export function buildSearchKeywords(title: string, tags: string[], zone: string, channelName: string): string[] {
  const words = `${title} ${tags.join(' ')} ${zone} ${channelName}`
    .toLowerCase()
    .split(/[^a-z0-9\u00c0-\u024f]+/i)
    .filter((w) => w.length >= 2);
  return Array.from(new Set(words)).slice(0, 40);
}

export async function createStudioVideoFromUpload(input: {
  videoId: string;
  title: string;
  videoUrl: string;
  storagePath: string;
  thumbnailUrl?: string;
  spriteUrl?: string;
  spriteMeta?: SpriteSheetMeta;
  durationSec: number;
  width: number;
  height: number;
  codec: string;
  fps: number;
  fileSizeBytes: number;
  type: 'video' | 'short';
  seriesId?: string;
  partNumber?: number;
  zone?: string;
  allowComments?: boolean;
  description?: string;
  mood?: MoodId;
  spoilerHeavy?: boolean;
}): Promise<VideoDoc> {
  const user = requireActiveNonBannedUser();
  const channel = await ensureCreatorChannel();
  const now = new Date().toISOString();
  const cleanTitle = (input.title || lt('New Video', 'Video Baru')).trim().slice(0, 100);
  const maxQ = inferQualityFromDimensions(input.width, input.height);
  const ladder: VideoQuality[] = ['144p', '240p', '360p', '480p', '540p', '720p', '1080p', '1440p', '2160p'];
  const maxIdx = Math.max(0, ladder.indexOf(maxQ));
  const qualities = ladder.slice(0, maxIdx + 1);
  const zone = input.zone || 'anime';

  const doc: VideoDoc = {
    id: input.videoId,
    channelId: channel.id,
    ownerUid: user.id,
    channelName: channel.title,
    channelHandle: channel.handle,
    channelAvatar: channel.avatarUrl,
    isVerified: channel.verified,
    title: cleanTitle,
    description: input.description || '',
    thumbnailUrl: input.thumbnailUrl || channel.bannerUrl || './thumbnails/ch_banner_1.jpg',
    previewUrl: input.videoUrl,
    videoUrl: input.videoUrl,
    spriteUrl: input.spriteUrl,
    spriteMeta: input.spriteMeta,
    duration: Math.max(1, Math.round(input.durationSec || 1)),
    durationFormatted: formatDurationSec(input.durationSec || 1),
    category: zone.charAt(0).toUpperCase() + zone.slice(1),
    zone,
    subCategory: input.type === 'short' ? 'shorts' : 'original',
    tags: [],
    keywords: buildSearchKeywords(cleanTitle, [], zone, channel.title),
    visibility: 'private',
    language: 'id',
    license: 'standard',
    allowComments: input.allowComments ?? true,
    allowDanmaku: true,
    allowDislikes: true,
    allowCollaboration: true,
    allowRemix: true,
    allowDuets: false,
    isStudyFriendly: false,
    allowClipping: true,
    allowCapture: true,
    location: '',
    paidPromotion: false,
    paidPromotionBrand: '',
    isMadeForKids: false,
    usesAiContent: false,
    mentionedChannels: [],
    seriesId: input.seriesId || undefined,
    partNumber: input.partNumber || undefined,
    codec: input.codec,
    resolutionWidth: input.width,
    resolutionHeight: input.height,
    fileSizeBytes: input.fileSizeBytes,
    blockedCommentUserIds: [],
    endScreens: [],
    videoCards: [],
    moderationStatus: 'approved',
    type: input.type,
    qualities: qualities.length > 0 ? qualities : ['360p'],
    maxQuality: maxQ,
    fps: input.fps || 30,
    hasHdr: false,
    hasSubtitles: false,
    hasDubbing: false,
    mood: input.mood,
    spoilerHeavy: Boolean(input.spoilerHeavy),
    viewsCount: 0,
    likesCount: 0,
    dislikesCount: 0,
    commentsCount: 0,
    isAgeRestricted: false,
    isKidsSafe: true,
    status: 'ready',
    isDemo: false,
    storagePaths: [input.storagePath],
    createdAt: now,
    updatedAt: now,
  };

  await dataService.setDocument('videos', doc.id, doc);
  await dataService.setDocument('channels', channel.id, {
    videosCount: (channel.videosCount || 0) + 1,
    updatedAt: now,
  });

  void recordGamificationAction('upload', { targetId: doc.id });

  return doc;
}

export async function saveStudioVideoMetadata(
  videoId: string,
  patch: Partial<VideoDoc> & {
    customThumbBlob?: Blob | null;
    localizedThumbBlobs?: Record<string, Blob>;
    removedLocalizedThumbLangs?: string[];
  }
): Promise<VideoDoc> {
  const user = requireActiveNonBannedUser();
  const existing = await dataService.getDocument<VideoDoc>('videos', videoId);
  if (!existing) throw new Error(lt('Video not found.', 'Video tidak ditemukan.'));
  if (existing.ownerUid !== user.id && user.role !== 'admin') {
    throw new Error(lt('You do not have permission to edit this video.', 'Tidak memiliki izin mengedit video ini.'));
  }

  let thumbnailUrl = patch.thumbnailUrl ?? existing.thumbnailUrl;
  const storagePaths = [...(existing.storagePaths || [])];

  if (patch.customThumbBlob) {
    const compressed = await storageService.compressImage(patch.customThumbBlob, 1280, 720, 0.85).catch(() => patch.customThumbBlob!);
    const thumbPath = `/uploads/thumbnails/${videoId}_${Date.now()}.jpg`;
    const up = await storageService.uploadBlob(thumbPath, compressed);
    thumbnailUrl = up.downloadUrl;
    storagePaths.push(thumbPath);
  }

  const nextLocalizedThumbnails: Record<string, string> = {
    ...(existing.localizedThumbnails || {}),
    ...(patch.localizedThumbnails || {}),
  };

  for (const lang of patch.removedLocalizedThumbLangs || []) {
    delete nextLocalizedThumbnails[lang];
  }

  if (patch.localizedThumbBlobs) {
    for (const [langKey, rawBlob] of Object.entries(patch.localizedThumbBlobs)) {
      if (!rawBlob) continue;
      const cleanLang = langKey.trim().toLowerCase();
      if (!cleanLang) continue;
      const compressed = await storageService.compressImage(rawBlob, 1280, 720, 0.85).catch(() => rawBlob);
      const locPath = `/uploads/thumbnails/${videoId}_lang_${cleanLang}_${Date.now()}.jpg`;
      const up = await storageService.uploadBlob(locPath, compressed);
      nextLocalizedThumbnails[cleanLang] = up.downloadUrl;
      storagePaths.push(locPath);
    }
  }

  const cleanLocalizedThumbnails =
    Object.keys(nextLocalizedThumbnails).length > 0 ? nextLocalizedThumbnails : undefined;

  const nextTitle = (patch.title ?? existing.title).trim().slice(0, 100);
  if (!nextTitle) throw new Error(lt('Video title is required.', 'Judul video wajib diisi.'));

  const nextZone = patch.zone ?? existing.zone;
  const nextTags = patch.tags ?? existing.tags ?? [];
  const nextVisibility = patch.visibility ?? existing.visibility;
  const now = new Date().toISOString();

  const updated: VideoDoc = {
    ...existing,
    ...patch,
    title: nextTitle,
    thumbnailUrl,
    localizedThumbnails: cleanLocalizedThumbnails,
    zone: nextZone,
    category: patch.category ?? (nextZone.charAt(0).toUpperCase() + nextZone.slice(1)),
    tags: nextTags,
    keywords: buildSearchKeywords(nextTitle, nextTags, nextZone, existing.channelName),
    visibility: nextVisibility,
    scheduledAt: nextVisibility === 'scheduled' ? patch.scheduledAt ?? existing.scheduledAt : undefined,
    isPremiere: nextVisibility === 'scheduled' ? Boolean(patch.isPremiere ?? existing.isPremiere) : false,
    isKidsSafe: patch.isAgeRestricted ? false : (patch.isKidsSafe ?? existing.isKidsSafe),
    spoilerHeavy: patch.spoilerHeavy !== undefined ? Boolean(patch.spoilerHeavy) : existing.spoilerHeavy,
    mood: patch.mood !== undefined ? patch.mood : existing.mood,
    allowEmbeds: patch.allowEmbeds !== undefined ? Boolean(patch.allowEmbeds) : existing.allowEmbeds,
    storagePaths,
    updatedAt: now,
  };
  delete (updated as any).customThumbBlob;
  delete (updated as any).localizedThumbBlobs;
  delete (updated as any).removedLocalizedThumbLangs;

  await dataService.setDocument('videos', videoId, updated);

  if (
    existing.visibility !== 'public' &&
    updated.visibility === 'public' &&
    updated.moderationStatus === 'approved'
  ) {
    const channel = await dataService.getDocument<ChannelDoc>('channels', updated.channelId).catch(() => null);
    if (channel) {
      void emitUploadNotificationForSubscribers(updated, channel).catch(() => {});
    }
    void triggerWebhookEvent({
      eventType: 'new_upload',
      channelId: updated.channelId,
      ownerUid: updated.ownerUid,
      data: {
        videoId: updated.id,
        title: updated.title,
        zone: updated.zone,
        visibility: updated.visibility,
        durationSec: updated.duration,
      },
    }).catch(() => {});
  }

  return updated;
}

export async function getCreatorVideos(ownerUid?: string): Promise<VideoDoc[]> {
  const uid = ownerUid || authService.getCurrentUser()?.id;
  if (!uid) return [];
  const res = await dataService.queryDocuments<VideoDoc>('videos', {
    filters: [{ field: 'ownerUid', op: '==', value: uid }],
    sorts: [{ field: 'createdAt', direction: 'desc' }],
    limit: 200,
  });
  return res.docs;
}

export async function searchCreatorChannels(query: string): Promise<ChannelDoc[]> {
  const res = await dataService.queryDocuments<ChannelDoc>('channels', { limit: 120 });
  const q = query.trim().toLowerCase().replace(/^@+/, '');
  const list = res.docs || [];
  if (!q) {
    return [...list].sort((a, b) => (b.subscribersCount || 0) - (a.subscribersCount || 0)).slice(0, 8);
  }
  return list
    .filter(
      (c) =>
        (c.handle || '').toLowerCase().includes(q) ||
        (c.title || '').toLowerCase().includes(q)
    )
    .sort((a, b) => (b.subscribersCount || 0) - (a.subscribersCount || 0))
    .slice(0, 8);
}

export async function bulkUpdateStudioVideos(
  videoIds: string[],
  action: { visibility?: VideoDoc['visibility']; zone?: string; deleteAll?: boolean }
): Promise<number> {
  requireActiveNonBannedUser();
  let count = 0;
  for (const id of videoIds) {
    if (action.deleteAll) {
      await deleteStudioVideo(id);
      count += 1;
    } else {
      await saveStudioVideoMetadata(id, {
        ...(action.visibility ? { visibility: action.visibility } : {}),
        ...(action.zone ? { zone: action.zone } : {}),
      });
      count += 1;
    }
  }
  return count;
}

export async function deleteStudioVideo(videoId: string): Promise<void> {
  const user = authService.getCurrentUser();
  if (!user) throw new Error(lt('Sign in to delete videos.', 'Masuk untuk menghapus video.'));
  const vid = await dataService.getDocument<VideoDoc>('videos', videoId);
  if (!vid) return;
  if (vid.ownerUid !== user.id && user.role !== 'admin') {
    throw new Error(lt('You do not have permission to delete this video.', 'Tidak memiliki izin menghapus video ini.'));
  }

  for (const sp of vid.storagePaths || []) {
    await storageService.deleteBlob(sp).catch(() => {});
  }
  await Promise.all([
    idbDeleteWhere<any>('tracks', (t) => t.videoId === videoId, 'id').catch(() => 0),
    idbDeleteWhere<any>('chapters', (c) => c.videoId === videoId, 'id').catch(() => 0),
    idbDeleteWhere<any>('comments', (c) => c.videoId === videoId, 'id').catch(() => 0),
    idbDeleteWhere<any>('danmaku', (d) => d.videoId === videoId, 'id').catch(() => 0),
    idbDeleteWhere<any>('xray_cards', (x) => x.videoId === videoId, 'id').catch(() => 0),
    idbDeleteWhere<any>('xray_suggestions', (x) => x.videoId === videoId, 'id').catch(() => 0),
    removeSubtitleTrackFromIndex('', videoId).catch(() => 0),
  ]);
  await dataService.deleteDocument('videos', videoId);
}

export async function getVideoChapters(videoId: string): Promise<ChapterDoc[]> {
  const res = await dataService.queryDocuments<ChapterDoc>('chapters', {
    filters: [{ field: 'videoId', op: '==', value: videoId }],
    limit: 100,
  });
  return [...res.docs].sort((a, b) => a.startSec - b.startSec);
}

export async function saveVideoChapters(videoId: string, chapters: ChapterDoc[]): Promise<ChapterDoc[]> {
  requireActiveNonBannedUser();
  const normalized = [...chapters]
    .filter((c) => c.title.trim().length > 0 && Number.isFinite(c.startSec) && c.startSec >= 0)
    .sort((a, b) => a.startSec - b.startSec)
    .map((c, idx) => ({
      ...c,
      id: c.id || `ch_${videoId}_${idx}_${Date.now()}`,
      videoId,
      title: c.title.trim().slice(0, 80),
      startSec: Math.round(c.startSec),
      isDemo: false,
    }));

  await idbDeleteWhere<ChapterDoc>('chapters', (c) => c.videoId === videoId, 'id');
  for (const ch of normalized) {
    await dataService.setDocument('chapters', ch.id, ch);
  }
  return normalized;
}

export async function getVideoTracks(videoId: string): Promise<TrackDoc[]> {
  const res = await dataService.queryDocuments<TrackDoc>('tracks', {
    filters: [{ field: 'videoId', op: '==', value: videoId }],
    limit: 1000,
  });
  return res.docs;
}

export async function addVideoTrack(input: {
  videoId: string;
  type: 'audio' | 'video' | 'subtitle' | 'lyrics';
  accessibilityRole?: TrackAccessibilityRole;
  language: string;
  label: string;
  file?: File | null;
  textContent?: string;
  quality?: VideoQuality | 'alt';
  fps?: number;
  syncOffsetMs?: number;
  durationSec?: number;
  isAiGenerated?: boolean;
  isDefault?: boolean;
  isInstrumental?: boolean;
  secondaryLanguage?: string;
}): Promise<TrackDoc> {
  requireActiveNonBannedUser();
  const video = await dataService.getDocument<VideoDoc>('videos', input.videoId);
  if (!video) throw new Error(lt('Video not found.', 'Video tidak ditemukan.'));

  const role: TrackAccessibilityRole = input.accessibilityRole || 'standard';
  if (role === 'audio_description' && input.type !== 'audio') {
    throw new Error(lt('Audio Description (AD) tracks must be of type audio.', 'Track Deskripsi Audio (AD) harus bertipe audio.'));
  }
  if (role === 'sign_language' && input.type !== 'video') {
    throw new Error(lt('Sign Language tracks must be of type video.', 'Track Bahasa Isyarat harus bertipe video.'));
  }
  if (role === 'sdh' && input.type !== 'subtitle') {
    throw new Error(lt('SDH tracks must be of type subtitle.', 'Track SDH harus bertipe subtitle.'));
  }

  const trackId = `trk_${input.type}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
  let format: TrackDoc['format'] = 'mp4';
  let blob: Blob;
  let ext = 'bin';
  let storedRawText: string | undefined;
  let validationStatus: TrackDoc['validationStatus'] = 'valid';
  let validationError: string | undefined;

  if (input.type === 'subtitle') {
    const raw = input.file ? await input.file.text() : input.textContent || '';
    if (!raw.trim()) throw new Error(lt('Subtitle file is empty.', 'Berkas subtitle kosong.'));
    const converted = subtitleFileToVtt(input.file?.name || 'subtitle.vtt', raw);
    const sdhCheck = parseAndValidateSdhText(converted.cueCount > 0 ? converted.vtt : raw);
    if (converted.cueCount === 0 || !sdhCheck.valid) {
      throw new Error(
        sdhCheck.errors[0] ||
          lt(
            'No valid subtitle time cues found (supports VTT, SRT, ASS).',
            'Tidak ditemukan cue waktu subtitle yang valid (mendukung VTT, SRT, ASS).'
          )
      );
    }
    storedRawText = converted.vtt;
    validationStatus = sdhCheck.status;
    validationError = sdhCheck.warnings[0];
    blob = new Blob([converted.vtt], { type: 'text/vtt' });
    format = converted.format;
    ext = 'vtt';
  } else if (input.type === 'lyrics') {
    const raw = input.file ? await input.file.text() : input.textContent || '';
    if (!raw.trim()) throw new Error(lt('Lyrics content or file is empty.', 'Konten atau berkas lirik kosong.'));
    const fileLower = (input.file?.name || '').toLowerCase();
    const hintFormat = fileLower.endsWith('.vtt') ? 'vtt' : undefined;
    const parsed = parseLyricsContent(raw, {
      hintFormat,
      durationHintSec: video.duration,
    });
    if (parsed.lines.length === 0) {
      throw new Error(
        parsed.errors[0] ||
          lt(
            'No valid lyrics timestamps found (use LRC [mm:ss.xx] or VTT format).',
            'Tidak ditemukan timestamp lirik yang valid (gunakan format LRC [mm:ss.xx] atau VTT).'
          )
      );
    }
    storedRawText = raw;
    blob = new Blob([raw], { type: 'text/plain;charset=utf-8' });
    format = parsed.format;
    ext = parsed.format === 'vtt' ? 'vtt' : 'lrc';
  } else {
    if (!input.file || input.file.size <= 0) {
      throw new Error(
        ltf("pleaseSelectAValidFile", "Pilih berkas {value1} yang valid.", { value1: input.type === 'audio' ? 'audio' : 'video' })
      );
    }
    blob = input.file;
    ext = input.file.name.split('.').pop()?.toLowerCase() || (input.type === 'audio' ? 'mp3' : 'mp4');
    format = ext === 'webm' ? 'webm' : ext === 'wav' ? 'wav' : 'mp4';
  }

  const storagePath = `/uploads/tracks/${input.videoId}/${trackId}.${ext}`;
  const up = await storageService.uploadBlob(storagePath, blob);

  const track: TrackDoc = {
    id: trackId,
    videoId: input.videoId,
    type: input.type,
    accessibilityRole: role,
    language: input.language || 'id',
    label: input.label.trim() || `${input.type.toUpperCase()} (${input.language})`,
    quality: role === 'sign_language' ? 'alt' : input.quality,
    fps: input.fps,
    srcUrl: up.downloadUrl,
    isDefault: Boolean(input.isDefault),
    format,
    isInstrumental: input.type === 'audio' ? Boolean(input.isInstrumental) : undefined,
    secondaryLanguage: input.secondaryLanguage?.trim() || undefined,
    rawText: storedRawText,
    syncOffsetMs: typeof input.syncOffsetMs === 'number' ? Math.round(input.syncOffsetMs) : 0,
    durationSec: typeof input.durationSec === 'number' ? input.durationSec : undefined,
    validationStatus,
    validationError,
    isAiGenerated: Boolean(input.isAiGenerated),
    isDemo: false,
    storagePath,
    createdAt: new Date().toISOString(),
  };

  await dataService.setDocument('tracks', trackId, track);

  const storagePaths = Array.from(new Set([...(video.storagePaths || []), storagePath]));
  const qualities =
    input.type === 'video' && input.quality && input.quality !== 'alt'
      ? Array.from(new Set([...(video.qualities || []), input.quality]))
      : video.qualities;

  await dataService.setDocument('videos', input.videoId, {
    hasSubtitles: video.hasSubtitles || input.type === 'subtitle',
    hasDubbing: video.hasDubbing || (input.type === 'audio' && role === 'standard'),
    hasAudioDescription: video.hasAudioDescription || role === 'audio_description',
    hasSignLanguage: video.hasSignLanguage || role === 'sign_language',
    hasSdh: video.hasSdh || role === 'sdh',
    qualities,
    storagePaths,
    updatedAt: new Date().toISOString(),
  });

  if (input.type === 'subtitle') {
    await indexSubtitleTrack(track).catch(() => 0);
  }

  return track;
}

export async function generateAiSubtitleTrackForVideo(
  videoId: string,
  targetLang: string,
  targetLabel: string
): Promise<TrackDoc> {
  requireActiveNonBannedUser();
  const [video, chapters] = await Promise.all([
    dataService.getDocument<VideoDoc>('videos', videoId),
    getVideoChapters(videoId),
  ]);
  if (!video) throw new Error(lt('Video not found.', 'Video tidak ditemukan.'));

  const cues = buildFallbackCuesFromVideo(
    toVideoItem(video, isSupportedLanguage(video.language) ? video.language : getActiveLanguage()),
    chapters,
    video.duration || 30
  );
  const translatedLines: string[] = ['WEBVTT', ''];

  const fmtVttTs = (sec: number) => {
    const safe = Math.max(0, sec);
    const h = Math.floor(safe / 3600);
    const m = Math.floor((safe % 3600) / 60);
    const s = Math.floor(safe % 60);
    const ms = Math.round((safe - Math.floor(safe)) * 1000);
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}.${String(ms).padStart(3, '0')}`;
  };

  for (const cue of cues) {
    const outText = await translateTextReal(cue.text, targetLang, video.language || 'auto');
    translatedLines.push(`${fmtVttTs(cue.startSec)} --> ${fmtVttTs(cue.endSec)}`);
    translatedLines.push(outText || cue.text);
    translatedLines.push('');
  }

  return addVideoTrack({
    videoId,
    type: 'subtitle',
    language: targetLang,
    label: `${targetLabel} (AI Caption)`,
    textContent: translatedLines.join('\n'),
    isAiGenerated: true,
  });
}

export async function deleteVideoTrack(trackId: string): Promise<void> {
  requireActiveNonBannedUser();
  const trk = await dataService.getDocument<TrackDoc>('tracks', trackId);
  if (!trk) return;
  if (trk.storagePath) {
    await storageService.deleteBlob(trk.storagePath).catch(() => {});
  }
  await dataService.deleteDocument('tracks', trackId);
  if (trk.type === 'subtitle') {
    await removeSubtitleTrackFromIndex(trackId, trk.videoId).catch(() => 0);
  }
  // Keep accessibility and track flags accurately synced on VideoDoc
  const remaining = await getVideoTracks(trk.videoId).catch(() => []);
  await dataService
    .setDocument('videos', trk.videoId, {
      hasSubtitles: remaining.some((t) => t.type === 'subtitle'),
      hasDubbing: remaining.some((t) => t.type === 'audio' && (t.accessibilityRole || 'standard') === 'standard'),
      hasAudioDescription: remaining.some((t) => t.type === 'audio' && t.accessibilityRole === 'audio_description'),
      hasSignLanguage: remaining.some((t) => t.type === 'video' && t.accessibilityRole === 'sign_language'),
      hasSdh: remaining.some((t) => t.type === 'subtitle' && t.accessibilityRole === 'sdh'),
      updatedAt: new Date().toISOString(),
    })
    .catch(() => {});
}

export async function saveVideoOverlays(
  videoId: string,
  endScreens: EndScreenElement[],
  videoCards: VideoCardOverlay[]
): Promise<void> {
  requireActiveNonBannedUser();
  await dataService.setDocument('videos', videoId, {
    endScreens,
    videoCards,
    updatedAt: new Date().toISOString(),
  });
}

export async function getCreatorCommentsAndDanmaku(ownerUid: string): Promise<{
  comments: (CommentDoc & { videoTitle?: string })[];
  danmaku: (DanmakuDoc & { videoTitle?: string })[];
}> {
  const videos = await getCreatorVideos(ownerUid);
  const vidMap = new Map(videos.map((v) => [v.id, v]));
  const vidIds = new Set(videos.map((v) => v.id));

  const [allComments, allDanmaku] = await Promise.all([
    idbGetAll<CommentDoc>('comments'),
    idbGetAll<DanmakuDoc>('danmaku'),
  ]);

  const comments = allComments
    .filter((c) => vidIds.has(c.videoId))
    .map((c) => ({ ...c, videoTitle: vidMap.get(c.videoId)?.title }))
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const danmaku = allDanmaku
    .filter((d) => vidIds.has(d.videoId))
    .map((d) => ({ ...d, videoTitle: vidMap.get(d.videoId)?.title }))
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  return { comments, danmaku };
}

export async function moderateCreatorComment(
  commentId: string,
  action: 'approve' | 'hide' | 'pin' | 'unpin' | 'heart' | 'delete' | 'block_user'
): Promise<void> {
  requireActiveNonBannedUser();
  const cmt = await dataService.getDocument<CommentDoc>('comments', commentId);
  if (!cmt) return;

  if (action === 'delete') {
    await dataService.deleteDocument('comments', commentId);
    return;
  }
  if (action === 'block_user') {
    const video = await dataService.getDocument<VideoDoc>('videos', cmt.videoId);
    if (video) {
      const nextBlocked = Array.from(new Set([...(video.blockedCommentUserIds || []), cmt.authorUid]));
      await dataService.setDocument('videos', video.id, { blockedCommentUserIds: nextBlocked });
    }
    await dataService.setDocument('comments', commentId, { isHidden: true, moderationStatus: 'hidden' });
    return;
  }

  const patch: Partial<CommentDoc> = { updatedAt: new Date().toISOString() };
  if (action === 'approve') {
    patch.isHidden = false;
    patch.moderationStatus = 'approved';
  } else if (action === 'hide') {
    patch.isHidden = true;
    patch.moderationStatus = 'hidden';
  } else if (action === 'pin') {
    patch.pinned = true;
  } else if (action === 'unpin') {
    patch.pinned = false;
  } else if (action === 'heart') {
    patch.isHeartedByCreator = !cmt.isHeartedByCreator;
  }
  await dataService.setDocument('comments', commentId, patch);
}

export async function moderateCreatorDanmaku(
  danmakuId: string,
  action: 'hide' | 'show' | 'delete' | 'block_user'
): Promise<void> {
  requireActiveNonBannedUser();
  const dmk = await dataService.getDocument<DanmakuDoc>('danmaku', danmakuId);
  if (!dmk) return;

  if (action === 'delete') {
    await dataService.deleteDocument('danmaku', danmakuId);
    return;
  }
  if (action === 'block_user') {
    const video = await dataService.getDocument<VideoDoc>('videos', dmk.videoId);
    if (video) {
      const nextBlocked = Array.from(new Set([...(video.blockedCommentUserIds || []), dmk.authorUid]));
      await dataService.setDocument('videos', video.id, { blockedCommentUserIds: nextBlocked });
    }
    await dataService.setDocument('danmaku', danmakuId, { isHidden: true });
    return;
  }
  await dataService.setDocument('danmaku', danmakuId, { isHidden: action === 'hide' });
}

export async function getCreatorPlaylists(ownerUid: string): Promise<PlaylistDoc[]> {
  const res = await dataService.queryDocuments<PlaylistDoc>('playlists', {
    filters: [{ field: 'ownerUid', op: '==', value: ownerUid }],
    limit: 100,
  });
  return res.docs;
}

export async function saveCreatorPlaylist(input: {
  id?: string;
  title: string;
  description?: string;
  visibility: PlaylistDoc['visibility'];
  videoIds: string[];
}): Promise<PlaylistDoc> {
  const user = requireActiveNonBannedUser();
  const cleanTitle = input.title.trim();
  if (!cleanTitle) throw new Error(lt('Playlist title cannot be empty.', 'Judul playlist tidak boleh kosong.'));
  const now = new Date().toISOString();
  const id = input.id || `pl_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
  const existing = input.id ? await dataService.getDocument<PlaylistDoc>('playlists', input.id) : null;
  const doc: PlaylistDoc = {
    id,
    ownerUid: existing?.ownerUid || user.id,
    channelId: user.id,
    title: cleanTitle,
    description: (input.description || '').trim(),
    visibility: input.visibility,
    videoIds: input.videoIds,
    isDemo: false,
    createdAt: existing?.createdAt || now,
    updatedAt: now,
  };
  await dataService.setDocument('playlists', id, doc);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('kurotube:playlists-updated'));
  }
  return doc;
}

export async function deleteCreatorPlaylist(playlistId: string): Promise<void> {
  requireActiveNonBannedUser();
  await dataService.deleteDocument('playlists', playlistId);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('kurotube:playlists-updated'));
  }
}

export async function getChannelCommunityPosts(channelId: string): Promise<CommunityPostDoc[]> {
  const res = await dataService.queryDocuments<CommunityPostDoc>('community_posts', {
    filters: [{ field: 'channelId', op: '==', value: channelId }],
    sorts: [{ field: 'createdAt', direction: 'desc' }],
    limit: 100,
  });
  return res.docs;
}

export async function saveCommunityPost(input: {
  id?: string;
  content: string;
  imageFile?: File | null;
  pollOptionsText?: string[];
}): Promise<CommunityPostDoc> {
  return saveDynamicPost({
    id: input.id,
    content: input.content,
    imageFiles: input.imageFile ? [input.imageFile] : undefined,
    pollOptionsText: input.pollOptionsText,
  });
}

export async function deleteCommunityPost(postId: string): Promise<void> {
  requireActiveNonBannedUser();
  await dataService.deleteDocument('community_posts', postId);
}

export async function getPremiereChats(videoId: string): Promise<PremiereChatDoc[]> {
  const res = await dataService.queryDocuments<PremiereChatDoc>('premiere_chats', {
    filters: [{ field: 'videoId', op: '==', value: videoId }],
    sorts: [{ field: 'createdAt', direction: 'asc' }],
    limit: 150,
  });
  return res.docs;
}

export async function sendPremiereChat(videoId: string, text: string): Promise<PremiereChatDoc> {
  const user = requireActiveNonBannedUser();
  const clean = text.trim().slice(0, 200);
  if (!clean) throw new Error(lt('Message cannot be empty.', 'Pesan tidak boleh kosong.'));
  const now = new Date().toISOString();
  const msg: Omit<PremiereChatDoc, 'id'> = {
    videoId,
    authorUid: user.id,
    authorName: user.displayName,
    authorAvatar: user.avatarUrl || '',
    text: clean,
    createdAt: now,
  };
  const id = await dataService.createDocument('premiere_chats', msg);
  return { id, ...msg };
}

export async function recordWatchRetentionSample(
  videoId: string,
  watchedSec: number,
  maxReachedSec: number,
  videoDurationSec: number,
  source: 'home' | 'search' | 'shorts' | 'channel' | 'direct' | 'playlist' | 'external' = 'direct'
): Promise<void> {
  if (!videoId || watchedSec <= 0) return;
  try {
    const vid = await dataService.getDocument<VideoDoc>('videos', videoId);
    if (!vid) return;
    const uid = authService.getCurrentUser()?.id || 'guest';
    const ua = typeof navigator !== 'undefined' ? navigator.userAgent : '';
    const device: 'mobile' | 'tablet' | 'desktop' = /iPad|Tablet/i.test(ua)
      ? 'tablet'
      : /Android|iPhone|Mobile/i.test(ua)
      ? 'mobile'
      : 'desktop';
    const locale =
      (typeof navigator !== 'undefined' && navigator.language) ||
      Intl.DateTimeFormat().resolvedOptions().locale ||
      'id-ID';
    const countryCode = locale.includes('-') ? locale.split('-')[1].toUpperCase() : 'ID';
    const now = new Date().toISOString();
    const sessionKey = `ret_${videoId}_${uid}`;
    const existing = (await idbGetAll<any>('analytics_events')).find((e) => e.id === sessionKey);
    await idbPut('analytics_events', {
      id: sessionKey,
      videoId,
      ownerUid: vid.ownerUid,
      viewerUid: uid,
      eventType: 'watch_progress',
      watchedSec: Math.max(watchedSec, existing?.watchedSec || 0),
      maxReachedSec: Math.max(maxReachedSec, existing?.maxReachedSec || 0),
      videoDurationSec: Math.max(1, Math.round(videoDurationSec || vid.duration || 1)),
      source,
      device,
      countryCode,
      publishedHour: vid.createdAt ? new Date(vid.createdAt).getHours() : new Date().getHours(),
      isDemoVideo: Boolean(vid.isDemo),
      createdAt: existing?.createdAt || now,
    });
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('kurotube:analytics-updated'));
    }
  } catch {}
}
