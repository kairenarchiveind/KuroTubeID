import {
  ChannelPlaybackPrefDoc,
  ChapterDoc,
  ClipDoc,
  CommunitySuggestionDoc,
  CommunitySuggestionStatus,
  CommunitySuggestionType,
  VideoDoc,
  ViewerNoteDoc,
  ViewerNoteKind,
} from '../types';
import { VideoNote } from '../components/video/playerCapabilities';
import { parseDescriptionChapters, sanitizePlainText } from '../utils/markdownAndTimestamps';
import { authService, dataService } from './index';
import { generateId } from './local/crypto';
import { idbDeleteWhere, idbGetAll } from './local/indexedDb';
import { lt } from '../i18n/langHelper';

export const CLIP_MIN_DURATION_SEC = 5;
export const CLIP_MAX_DURATION_SEC = 60;

export function validateClipBounds(
  startSec: number,
  endSec: number,
  videoDurationSec?: number
): {
  valid: boolean;
  startSec: number;
  endSec: number;
  durationSec: number;
  error?: string;
} {
  const s = Math.max(0, Math.round(Number(startSec) || 0));
  const rawEnd = Math.round(Number(endSec) || 0);
  const maxAllowedEnd =
    typeof videoDurationSec === 'number' && Number.isFinite(videoDurationSec) && videoDurationSec > 0
      ? Math.round(videoDurationSec)
      : rawEnd;
  const e = Math.min(maxAllowedEnd, Math.max(s, rawEnd));
  const dur = e - s;

  if (dur < CLIP_MIN_DURATION_SEC) {
    return {
      valid: false,
      startSec: s,
      endSec: e,
      durationSec: dur,
      error: lt(
        `Clip duration must be at least ${CLIP_MIN_DURATION_SEC} seconds.`,
        `Durasi klip minimal ${CLIP_MIN_DURATION_SEC} detik.`
      ),
    };
  }
  if (dur > CLIP_MAX_DURATION_SEC) {
    return {
      valid: false,
      startSec: s,
      endSec: e,
      durationSec: dur,
      error: lt(
        `Clip duration cannot exceed ${CLIP_MAX_DURATION_SEC} seconds.`,
        `Durasi klip maksimal ${CLIP_MAX_DURATION_SEC} detik.`
      ),
    };
  }
  return { valid: true, startSec: s, endSec: e, durationSec: dur };
}

// =========================================================================
// A. Clips
// =========================================================================

export async function createVideoClip(input: {
  videoId: string;
  title: string;
  startSec: number;
  endSec: number;
  isSpoiler?: boolean;
}): Promise<ClipDoc> {
  const user = authService.getCurrentUser();
  if (!user) throw new Error(lt('Sign in to create and publish clips.', 'Masuk ke akun untuk membuat & mempublikasikan klip.'));
  if (user.isBanned) throw new Error(lt('Your account is currently restricted.', 'Akun sedang dibatasi.'));

  const video = await dataService.getDocument<VideoDoc>('videos', input.videoId);
  if (!video) throw new Error(lt('Source video not found.', 'Video sumber tidak ditemukan.'));
  if (video.allowClipping === false) {
    throw new Error(lt('The video owner disabled clip creation for this video.', 'Pemilik video menonaktifkan pembuatan klip untuk video ini.'));
  }

  const cleanTitle = sanitizePlainText(input.title, 100);
  if (!cleanTitle) throw new Error(lt('Clip title is required.', 'Judul klip wajib diisi.'));

  const check = validateClipBounds(input.startSec, input.endSec, video.duration);
  if (!check.valid) throw new Error(check.error || lt('Invalid clip time range.', 'Rentang waktu klip tidak valid.'));

  const now = new Date().toISOString();
  const id = generateId('clip');
  const clip: ClipDoc = {
    id,
    videoId: video.id,
    videoTitle: video.title,
    videoThumbnailUrl: video.thumbnailUrl,
    channelId: video.channelId,
    channelName: video.channelName,
    creatorUid: user.id,
    creatorName: user.displayName || user.username,
    creatorAvatar: user.avatarUrl,
    title: cleanTitle,
    startSec: check.startSec,
    endSec: check.endSec,
    durationSec: check.durationSec,
    viewsCount: 0,
    likesCount: 0,
    likedByUids: [],
    isSpoiler: Boolean(input.isSpoiler),
    isDemo: false,
    createdAt: now,
    updatedAt: now,
  };

  await dataService.setDocument('clips', id, clip);
  return clip;
}

export async function getClipsFeed(limit = 60): Promise<ClipDoc[]> {
  const all = await idbGetAll<ClipDoc>('clips');
  return [...all]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, limit);
}

export async function getClipsForVideo(videoId: string): Promise<ClipDoc[]> {
  const res = await dataService.queryDocuments<ClipDoc>('clips', {
    filters: [{ field: 'videoId', op: '==', value: videoId }],
    limit: 50,
  });
  return [...res.docs].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export async function getClipById(clipId: string): Promise<ClipDoc | null> {
  if (!clipId) return null;
  return dataService.getDocument<ClipDoc>('clips', clipId);
}

export async function deleteVideoClip(clipId: string): Promise<void> {
  const user = authService.getCurrentUser();
  if (!user) throw new Error(lt('Sign in to delete clips.', 'Masuk untuk menghapus klip.'));
  await dataService.deleteDocument('clips', clipId);
}

export async function incrementClipViews(clipId: string): Promise<void> {
  const clip = await dataService.getDocument<ClipDoc>('clips', clipId);
  if (!clip) return;
  const user = authService.getCurrentUser();
  if (!user) return; // direct policy update requires logged-in user; silent no-op for guests
  await dataService
    .setDocument('clips', clipId, {
      viewsCount: (clip.viewsCount || 0) + 1,
      updatedAt: new Date().toISOString(),
    })
    .catch(() => {});
}

export async function toggleClipLike(clipId: string): Promise<ClipDoc | null> {
  const user = authService.getCurrentUser();
  if (!user) throw new Error(lt('Sign in to like clips.', 'Masuk untuk menyukai klip.'));
  const clip = await dataService.getDocument<ClipDoc>('clips', clipId);
  if (!clip) return null;
  const currentLiked = new Set(clip.likedByUids || []);
  if (currentLiked.has(user.id)) {
    currentLiked.delete(user.id);
  } else {
    currentLiked.add(user.id);
  }
  const likedByUids = Array.from(currentLiked);
  const updated: ClipDoc = {
    ...clip,
    likedByUids,
    likesCount: likedByUids.length,
    updatedAt: new Date().toISOString(),
  };
  await dataService.setDocument('clips', clipId, updated);
  return updated;
}

// =========================================================================
// C. Personal Notes & Bookmarks (Migrating legacy kurotube_notes_* localStorage)
// =========================================================================

function toVideoNote(doc: ViewerNoteDoc): VideoNote {
  return {
    id: doc.id,
    videoId: doc.videoId,
    timeSec: doc.timeSec,
    kind: doc.kind,
    title: doc.title,
    color: doc.color,
    text: doc.text,
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
  };
}

function getGuestNotesStorageKey(videoId: string): string {
  return `kurotube_notes_${videoId}`;
}

export async function migrateLegacyNotesForVideo(videoId: string): Promise<void> {
  const user = authService.getCurrentUser();
  if (!user || typeof window === 'undefined') return;
  const key = getGuestNotesStorageKey(videoId);
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) return;

    const existing = await idbGetAll<ViewerNoteDoc>('viewer_notes');
    const existingIds = new Set(existing.filter((n) => n.uid === user.id).map((n) => n.id));
    const now = new Date().toISOString();

    for (const item of parsed) {
      const id = typeof item?.id === 'string' && item.id ? item.id : generateId('vnote');
      if (existingIds.has(id)) continue;
      const doc: ViewerNoteDoc = {
        id,
        uid: user.id,
        videoId,
        timeSec: Math.max(0, Number(item?.timeSec) || 0),
        kind: item?.kind === 'bookmark' ? 'bookmark' : 'note',
        title: item?.title ? sanitizePlainText(item.title, 80) : undefined,
        color: item?.color || (item?.kind === 'bookmark' ? '#38bdf8' : '#a855f7'),
        text: sanitizePlainText(item?.text || '', 4000),
        createdAt: item?.createdAt || now,
        updatedAt: item?.updatedAt || item?.createdAt || now,
      };
      await dataService.setDocument('viewer_notes', id, doc);
    }

    localStorage.removeItem(key);
  } catch {}
}

export async function getVideoNotes(videoId: string): Promise<VideoNote[]> {
  const user = authService.getCurrentUser();
  if (!user) {
    try {
      const raw = localStorage.getItem(getGuestNotesStorageKey(videoId));
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr.sort((a: VideoNote, b: VideoNote) => a.timeSec - b.timeSec) : [];
    } catch {
      return [];
    }
  }

  await migrateLegacyNotesForVideo(videoId);
  const res = await dataService.queryDocuments<ViewerNoteDoc>('viewer_notes', {
    filters: [
      { field: 'uid', op: '==', value: user.id },
      { field: 'videoId', op: '==', value: videoId },
    ],
    limit: 200,
  });

  return [...res.docs].map(toVideoNote).sort((a, b) => a.timeSec - b.timeSec);
}

export async function saveVideoNote(input: {
  id?: string;
  videoId: string;
  videoTitle?: string;
  videoThumbnailUrl?: string;
  timeSec: number;
  kind?: ViewerNoteKind;
  title?: string;
  color?: string;
  text: string;
}): Promise<VideoNote> {
  const user = authService.getCurrentUser();
  const kind: ViewerNoteKind = input.kind === 'bookmark' ? 'bookmark' : 'note';
  const cleanTitle = input.title ? sanitizePlainText(input.title, 80) : undefined;
  const cleanText = sanitizePlainText(input.text, 4000);
  if (!cleanText && !cleanTitle) {
    throw new Error(lt('Note content or bookmark label cannot be empty.', 'Isi catatan atau label bookmark tidak boleh kosong.'));
  }

  const now = new Date().toISOString();
  const id = input.id || generateId('vnote');
  const noteObj: VideoNote = {
    id,
    videoId: input.videoId,
    timeSec: Math.max(0, Math.round(input.timeSec)),
    kind,
    title: cleanTitle,
    color: input.color || (kind === 'bookmark' ? '#38bdf8' : '#a855f7'),
    text: cleanText || cleanTitle || '',
    createdAt: now,
    updatedAt: now,
  };

  if (!user) {
    const key = getGuestNotesStorageKey(input.videoId);
    const existing = await getVideoNotes(input.videoId);
    const next = [...existing.filter((x) => x.id !== id), noteObj].sort((a, b) => a.timeSec - b.timeSec);
    localStorage.setItem(key, JSON.stringify(next));
    return noteObj;
  }

  const doc: ViewerNoteDoc = {
    id,
    uid: user.id,
    videoId: input.videoId,
    videoTitle: input.videoTitle,
    videoThumbnailUrl: input.videoThumbnailUrl,
    timeSec: noteObj.timeSec,
    kind,
    title: cleanTitle,
    color: noteObj.color,
    text: noteObj.text,
    createdAt: now,
    updatedAt: now,
  };
  await dataService.setDocument('viewer_notes', id, doc);
  return noteObj;
}

export async function deleteVideoNote(noteId: string, videoId: string): Promise<void> {
  const user = authService.getCurrentUser();
  if (!user) {
    const key = getGuestNotesStorageKey(videoId);
    const existing = await getVideoNotes(videoId);
    const next = existing.filter((x) => x.id !== noteId);
    localStorage.setItem(key, JSON.stringify(next));
    return;
  }
  await dataService.deleteDocument('viewer_notes', noteId);
}

export async function getAllUserNotes(
  query = '',
  kindFilter: 'all' | ViewerNoteKind = 'all'
): Promise<ViewerNoteDoc[]> {
  const user = authService.getCurrentUser();
  let list: ViewerNoteDoc[] = [];

  if (!user) {
    // Gather guest notes across localStorage
    if (typeof localStorage !== 'undefined') {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (!k || !k.startsWith('kurotube_notes_')) continue;
        const vidId = k.slice('kurotube_notes_'.length);
        try {
          const parsed = JSON.parse(localStorage.getItem(k) || '[]');
          if (Array.isArray(parsed)) {
            for (const n of parsed) {
              list.push({
                id: n.id,
                uid: 'guest',
                videoId: vidId,
                timeSec: n.timeSec || 0,
                kind: n.kind === 'bookmark' ? 'bookmark' : 'note',
                title: n.title,
                color: n.color,
                text: n.text || '',
                createdAt: n.createdAt || new Date().toISOString(),
                updatedAt: n.updatedAt || n.createdAt || new Date().toISOString(),
              });
            }
          }
        } catch {}
      }
    }
  } else {
    const res = await dataService.queryDocuments<ViewerNoteDoc>('viewer_notes', {
      filters: [{ field: 'uid', op: '==', value: user.id }],
      limit: 500,
    });
    list = res.docs;
  }

  const q = query.trim().toLowerCase();
  return list
    .filter((n) => {
      if (kindFilter !== 'all' && n.kind !== kindFilter) return false;
      if (!q) return true;
      return (
        n.text.toLowerCase().includes(q) ||
        (n.title || '').toLowerCase().includes(q) ||
        (n.videoTitle || '').toLowerCase().includes(q)
      );
    })
    .sort((a, b) => new Date(b.updatedAt || b.createdAt).getTime() - new Date(a.updatedAt || a.createdAt).getTime());
}

function fmtMMSS(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const rem = s % 60;
  return h > 0
    ? `${h}:${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`
    : `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

export function exportNotesMarkdown(notes: ViewerNoteDoc[]): string {
  const exportedLabel = lt('Exported:', 'Diekspor:');
  const docTitle = lt('KuroTube My Notes & Bookmarks', 'KuroTube Catatan & Bookmark Saya');
  const header = `# ${docTitle}\n\n${exportedLabel} ${new Date().toISOString()}\nTotal: ${notes.length}\n\n---\n\n`;
  const grouped = new Map<string, ViewerNoteDoc[]>();
  for (const n of notes) {
    const arr = grouped.get(n.videoId) || [];
    arr.push(n);
    grouped.set(n.videoId, arr);
  }

  const sections: string[] = [];
  for (const [videoId, items] of grouped.entries()) {
    const vidTitle = items[0]?.videoTitle || `Video ${videoId}`;
    const sorted = [...items].sort((a, b) => a.timeSec - b.timeSec);
    const lines = sorted.map((item) => {
      const ts = fmtMMSS(item.timeSec);
      const link = `[${ts}](#/watch/${videoId}?t=${Math.floor(item.timeSec)})`;
      const badge = item.kind === 'bookmark' ? `[BOOKMARK${item.title ? `: ${item.title}` : ''}]` : '[NOTE]';
      return `- ${link} **${badge}** — ${item.text}`;
    });
    sections.push(`## ${vidTitle}\n\n${lines.join('\n')}`);
  }

  return header + sections.join('\n\n');
}

export function exportNotesJson(notes: ViewerNoteDoc[]): string {
  return JSON.stringify(
    {
      schema: 'kurotube.notes.v1',
      exportedAt: new Date().toISOString(),
      count: notes.length,
      notes: notes.map((n) => ({
        ...n,
        timestampLink: `#/watch/${n.videoId}?t=${Math.floor(n.timeSec)}`,
      })),
    },
    null,
    2
  );
}

// =========================================================================
// D. Community Chapters & Skip Markers (Merged with Studio + Description)
// =========================================================================

export async function getCommunitySuggestions(videoId: string): Promise<CommunitySuggestionDoc[]> {
  const res = await dataService.queryDocuments<CommunitySuggestionDoc>('community_suggestions', {
    filters: [{ field: 'videoId', op: '==', value: videoId }],
    limit: 100,
  });
  return [...res.docs].sort((a, b) => (b.upvotes || 0) - (a.upvotes || 0) || a.startSec - b.startSec);
}

export async function submitCommunitySuggestion(input: {
  videoId: string;
  type: CommunitySuggestionType;
  label: string;
  startSec: number;
  endSec?: number;
}): Promise<CommunitySuggestionDoc> {
  const user = authService.getCurrentUser();
  if (!user) throw new Error(lt('Sign in to suggest chapters or skip markers.', 'Masuk ke akun untuk mengusulkan babak atau penanda skip.'));
  if (user.isBanned) throw new Error(lt('Your account is currently restricted.', 'Akun sedang dibatasi.'));

  const cleanLabel = sanitizePlainText(input.label, 80);
  if (!cleanLabel) throw new Error(lt('Chapter or skip marker label is required.', 'Label babak atau penanda skip wajib diisi.'));

  const startSec = Math.max(0, Math.round(input.startSec));
  const endSec =
    input.type === 'chapter'
      ? undefined
      : Math.max(startSec + 2, Math.round(input.endSec ?? startSec + 12));

  const video = await dataService.getDocument<VideoDoc>('videos', input.videoId);
  const isOwnerOrAdmin = Boolean(video && (video.ownerUid === user.id || user.role === 'admin'));

  const now = new Date().toISOString();
  const id = generateId('csug');
  const doc: CommunitySuggestionDoc = {
    id,
    videoId: input.videoId,
    type: input.type,
    label: cleanLabel,
    startSec,
    endSec,
    proposerUid: user.id,
    proposerName: user.displayName || user.username,
    upvoterUids: [user.id],
    upvotes: 1,
    status: isOwnerOrAdmin ? 'approved' : 'pending',
    reviewedByUid: isOwnerOrAdmin ? user.id : undefined,
    reviewedAt: isOwnerOrAdmin ? now : undefined,
    createdAt: now,
    updatedAt: now,
  };

  await dataService.setDocument('community_suggestions', id, doc);

  if (isOwnerOrAdmin && doc.type === 'chapter') {
    await mergeApprovedChapterIntoChaptersStore(doc);
  }
  return doc;
}

async function mergeApprovedChapterIntoChaptersStore(sug: CommunitySuggestionDoc): Promise<void> {
  if (sug.type !== 'chapter') return;
  const existingRes = await dataService.queryDocuments<ChapterDoc>('chapters', {
    filters: [{ field: 'videoId', op: '==', value: sug.videoId }],
    limit: 100,
  });
  const duplicate = existingRes.docs.find((c) => Math.abs(c.startSec - sug.startSec) <= 2);
  if (duplicate) return;

  const chapterDoc: ChapterDoc = {
    id: `ch_comm_${sug.id}`,
    videoId: sug.videoId,
    title: sug.label,
    startSec: sug.startSec,
    isDemo: false,
  };
  await dataService.setDocument('chapters', chapterDoc.id, chapterDoc);
}

export async function toggleCommunitySuggestionVote(suggestionId: string): Promise<CommunitySuggestionDoc> {
  const user = authService.getCurrentUser();
  if (!user) throw new Error(lt('Sign in to upvote.', 'Masuk untuk memberi suara (upvote).'));
  const sug = await dataService.getDocument<CommunitySuggestionDoc>('community_suggestions', suggestionId);
  if (!sug) throw new Error(lt('Suggestion not found.', 'Usulan tidak ditemukan.'));

  const voters = new Set(sug.upvoterUids || []);
  if (voters.has(user.id)) voters.delete(user.id);
  else voters.add(user.id);

  const upvoterUids = Array.from(voters);
  const updated: CommunitySuggestionDoc = {
    ...sug,
    upvoterUids,
    upvotes: upvoterUids.length,
    updatedAt: new Date().toISOString(),
  };
  await dataService.setDocument('community_suggestions', suggestionId, updated);
  return updated;
}

export async function reviewCommunitySuggestion(
  suggestionId: string,
  decision: Extract<CommunitySuggestionStatus, 'approved' | 'rejected'>
): Promise<CommunitySuggestionDoc> {
  const user = authService.getCurrentUser();
  if (!user) throw new Error(lt('Sign in as owner or admin to review suggestions.', 'Masuk sebagai pemilik atau admin untuk meninjau usulan.'));
  const sug = await dataService.getDocument<CommunitySuggestionDoc>('community_suggestions', suggestionId);
  if (!sug) throw new Error(lt('Suggestion not found.', 'Usulan tidak ditemukan.'));

  const video = await dataService.getDocument<VideoDoc>('videos', sug.videoId);
  if (video && video.ownerUid !== user.id && user.role !== 'admin') {
    throw new Error(lt('Only the video owner or admin can approve suggestions.', 'Hanya pemilik video atau admin yang dapat menyetujui usulan.'));
  }

  const now = new Date().toISOString();
  const updated: CommunitySuggestionDoc = {
    ...sug,
    status: decision,
    reviewedByUid: user.id,
    reviewedAt: now,
    updatedAt: now,
  };
  await dataService.setDocument('community_suggestions', suggestionId, updated);

  if (decision === 'approved' && updated.type === 'chapter') {
    await mergeApprovedChapterIntoChaptersStore(updated);
  } else if (decision === 'rejected' && updated.type === 'chapter') {
    await idbDeleteWhere<ChapterDoc>('chapters', (c) => c.id === `ch_comm_${updated.id}`, 'id').catch(() => 0);
  }
  return updated;
}

export function buildMergedVideoChapters(input: {
  videoId: string;
  description?: string | null;
  studioChapters?: ChapterDoc[];
  approvedCommunitySuggestions?: CommunitySuggestionDoc[];
}): ChapterDoc[] {
  const merged: ChapterDoc[] = [];
  const addIfDistinct = (ch: ChapterDoc) => {
    if (merged.some((m) => Math.abs(m.startSec - ch.startSec) <= 2)) return;
    merged.push(ch);
  };

  // 1. Studio / DB chapters have highest priority
  for (const ch of input.studioChapters || []) {
    if (ch.title?.trim()) {
      addIfDistinct(ch);
    }
  }

  // 2. Approved community chapters merge seamlessly into the same list
  for (const sug of input.approvedCommunitySuggestions || []) {
    if (sug.status === 'approved' && sug.type === 'chapter') {
      addIfDistinct({
        id: `ch_comm_${sug.id}`,
        videoId: input.videoId,
        title: sug.label,
        startSec: sug.startSec,
      });
    }
  }

  // 3. Description-parsed chapters (e.g., "01:20 Pembahasan")
  for (const descCh of parseDescriptionChapters(input.description)) {
    addIfDistinct({
      id: `ch_desc_${input.videoId}_${descCh.startSec}`,
      videoId: input.videoId,
      title: descCh.title,
      startSec: descCh.startSec,
    });
  }

  return merged.sort((a, b) => a.startSec - b.startSec);
}

// =========================================================================
// F. Per-Channel Remembered Playback Preferences
// =========================================================================

export async function getChannelPlaybackPref(
  channelId?: string
): Promise<ChannelPlaybackPrefDoc | null> {
  const user = authService.getCurrentUser();
  if (!user || !channelId) return null;
  return dataService.getDocument<ChannelPlaybackPrefDoc>('channel_prefs', `${user.id}_${channelId}`);
}

export async function saveChannelPlaybackPref(input: {
  channelId?: string;
  channelName: string;
  speed: number;
  subtitleLanguage?: string;
  audioLanguage?: string;
}): Promise<ChannelPlaybackPrefDoc | null> {
  const user = authService.getCurrentUser();
  const channelId = input.channelId || `ch_name_${input.channelName.toLowerCase().replace(/\s+/g, '_')}`;
  if (!user) {
    // Guest fallback in localStorage
    try {
      localStorage.setItem(
        `kurotube_ch_pref_${channelId}`,
        JSON.stringify({
          channelId,
          channelName: input.channelName,
          speed: input.speed,
          subtitleLanguage: input.subtitleLanguage,
          audioLanguage: input.audioLanguage,
          updatedAt: new Date().toISOString(),
        })
      );
    } catch {}
    return null;
  }

  const id = `${user.id}_${channelId}`;
  const doc: ChannelPlaybackPrefDoc = {
    id,
    uid: user.id,
    channelId,
    channelName: input.channelName,
    speed: input.speed,
    subtitleLanguage: input.subtitleLanguage,
    audioLanguage: input.audioLanguage,
    updatedAt: new Date().toISOString(),
  };
  await dataService.setDocument('channel_prefs', id, doc);
  return doc;
}

export async function getAllChannelPlaybackPrefs(): Promise<ChannelPlaybackPrefDoc[]> {
  const user = authService.getCurrentUser();
  if (!user) return [];
  const res = await dataService.queryDocuments<ChannelPlaybackPrefDoc>('channel_prefs', {
    filters: [{ field: 'uid', op: '==', value: user.id }],
    limit: 100,
  });
  return [...res.docs].sort(
    (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
  );
}

export async function deleteChannelPlaybackPref(prefId: string): Promise<void> {
  await dataService.deleteDocument('channel_prefs', prefId);
}
