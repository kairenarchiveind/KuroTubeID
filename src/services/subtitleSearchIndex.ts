import { SubtitleCue, buildFallbackCuesFromVideo, parseWebVtt } from '../components/video/subtitleAndTranslate';
import { Language, SubtitleIndexDoc, SubtitleIndexPosting, TrackDoc, VideoDoc, VideoItem } from '../types';
import { dataService, storageService } from './index';
import { idbDeleteWhere, idbGet, idbGetAll, idbPut } from './local/indexedDb';
import { getPublicVideoDocs, toVideoItem } from './videoService';
import { isVideoHiddenByVaultSync } from './privacyVaultService';
import { getActiveLanguage } from '../i18n/langHelper';
import { isSupportedLanguage } from '../i18n/localeRegistry';

export interface SubtitleIndexHit {
  videoId: string;
  trackId: string;
  language: string;
  startSec: number;
  endSec: number;
  snippet: string;
  matchedTokens: string[];
  score: number;
}

export interface InsideVideoSearchResult extends SubtitleIndexHit {
  video: VideoItem;
}

const INDEX_META_DOC_ID = '__meta__';

const STOPWORDS = new Set([
  'dan', 'yang', 'di', 'ke', 'dari', 'ini', 'itu', 'untuk', 'pada', 'dengan', 'atau',
  'the', 'and', 'for', 'with', 'that', 'this', 'from', 'are', 'was', 'you',
]);

export function tokenizeSubtitleText(text: string): string[] {
  const cleaned = String(text || '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]+/gu, ' ')
    .trim();
  if (!cleaned) return [];
  const rawTokens = cleaned.split(/\s+/).filter((t) => t.length >= 2 && !STOPWORDS.has(t));
  return Array.from(new Set(rawTokens));
}

export function buildInvertedIndexFromCues(
  entries: Array<{
    videoId: string;
    trackId: string;
    language: string;
    cues: SubtitleCue[];
  }>
): Map<string, SubtitleIndexPosting[]> {
  const index = new Map<string, SubtitleIndexPosting[]>();

  for (const entry of entries) {
    for (const cue of entry.cues) {
      const tokens = tokenizeSubtitleText(cue.text);
      if (tokens.length === 0) continue;
      const posting: SubtitleIndexPosting = {
        videoId: entry.videoId,
        trackId: entry.trackId,
        language: entry.language || 'id',
        startSec: Math.round(cue.startSec * 10) / 10,
        endSec: Math.round(cue.endSec * 10) / 10,
        text: cue.text.trim().slice(0, 240),
      };

      for (const token of tokens) {
        const list = index.get(token) || [];
        // Avoid duplicate identical cue posting for the same token
        if (!list.some((p) => p.trackId === posting.trackId && p.startSec === posting.startSec)) {
          list.push(posting);
          index.set(token, list);
        }
      }
    }
  }

  return index;
}

export function queryInvertedSubtitleIndex(
  indexMap: Map<string, SubtitleIndexPosting[]>,
  query: string,
  limit = 40
): SubtitleIndexHit[] {
  const queryTokens = tokenizeSubtitleText(query);
  if (queryTokens.length === 0) return [];

  const candidateMap = new Map<
    string,
    { posting: SubtitleIndexPosting; matchedTokens: Set<string>; score: number }
  >();

  for (const qTok of queryTokens) {
    // Exact token lookup first
    const exactPostings = indexMap.get(qTok) || [];
    for (const p of exactPostings) {
      const key = `${p.videoId}_${p.trackId}_${p.startSec}`;
      const existing = candidateMap.get(key) || {
        posting: p,
        matchedTokens: new Set<string>(),
        score: 0,
      };
      existing.matchedTokens.add(qTok);
      existing.score += 10;
      candidateMap.set(key, existing);
    }

    // Prefix lookup for partial words (>= 3 chars)
    if (qTok.length >= 3) {
      for (const [tok, postings] of indexMap.entries()) {
        if (tok === qTok || !tok.startsWith(qTok)) continue;
        for (const p of postings) {
          const key = `${p.videoId}_${p.trackId}_${p.startSec}`;
          const existing = candidateMap.get(key) || {
            posting: p,
            matchedTokens: new Set<string>(),
            score: 0,
          };
          existing.matchedTokens.add(qTok);
          existing.score += 4;
          candidateMap.set(key, existing);
        }
      }
    }
  }

  const normalizedQuery = query.trim().toLowerCase();
  const hits: SubtitleIndexHit[] = Array.from(candidateMap.values()).map((c) => {
    const phraseBonus = c.posting.text.toLowerCase().includes(normalizedQuery) ? 15 : 0;
    return {
      videoId: c.posting.videoId,
      trackId: c.posting.trackId,
      language: c.posting.language,
      startSec: c.posting.startSec,
      endSec: c.posting.endSec,
      snippet: c.posting.text,
      matchedTokens: Array.from(c.matchedTokens),
      score: c.score + c.matchedTokens.size * 5 + phraseBonus,
    };
  });

  hits.sort((a, b) => b.score - a.score || a.startSec - b.startSec);
  return hits.slice(0, limit);
}

async function resolveTrackVttText(track: TrackDoc): Promise<string> {
  if (track.storagePath) {
    const blob = await storageService.getBlob(track.storagePath).catch(() => null);
    if (blob) {
      return await blob.text();
    }
  }
  if (track.srcUrl && track.srcUrl.startsWith('idb://')) {
    const blob = await storageService.getBlob(track.srcUrl.replace(/^idb:\/\//, '')).catch(() => null);
    if (blob) {
      return await blob.text();
    }
  }
  if (track.srcUrl && !track.srcUrl.startsWith('idb://') && typeof fetch === 'function') {
    const res = await fetch(track.srcUrl).catch(() => null);
    if (res && res.ok) {
      return await res.text();
    }
  }
  return '';
}

export async function indexSubtitleTrack(track: TrackDoc, rawVttText?: string): Promise<number> {
  if (track.type !== 'subtitle') return 0;
  const vtt = rawVttText ?? (await resolveTrackVttText(track));
  if (!vtt.trim()) return 0;
  const cues = parseWebVtt(vtt);
  if (cues.length === 0) return 0;

  const built = buildInvertedIndexFromCues([
    {
      videoId: track.videoId,
      trackId: track.id,
      language: track.language || 'id',
      cues,
    },
  ]);

  const now = new Date().toISOString();
  for (const [token, postings] of built.entries()) {
    const existing = await idbGet<SubtitleIndexDoc>('subtitle_index', token);
    const prevPostings = (existing?.postings || []).filter((p) => p.trackId !== track.id);
    const doc: SubtitleIndexDoc = {
      id: token,
      token,
      postings: [...prevPostings, ...postings],
      updatedAt: now,
    };
    await idbPut('subtitle_index', doc);
  }
  return built.size;
}

export async function removeSubtitleTrackFromIndex(trackId: string, videoId?: string): Promise<void> {
  const allDocs = await idbGetAll<SubtitleIndexDoc>('subtitle_index');
  const now = new Date().toISOString();
  for (const doc of allDocs) {
    if (doc.id === INDEX_META_DOC_ID) continue;
    const filtered = (doc.postings || []).filter((p) => {
      if (trackId && p.trackId === trackId) return false;
      if (videoId && p.videoId === videoId) return false;
      return true;
    });
    if (filtered.length === (doc.postings || []).length) continue;
    if (filtered.length === 0) {
      await idbDeleteWhere<SubtitleIndexDoc>('subtitle_index', (d) => d.id === doc.id, 'id');
    } else {
      await idbPut('subtitle_index', { ...doc, postings: filtered, updatedAt: now });
    }
  }
}

let seedPromise: Promise<void> | null = null;

export async function ensureSubtitleIndexSeeded(): Promise<void> {
  const meta = await idbGet<any>('subtitle_index', INDEX_META_DOC_ID);
  if (meta?.seeded) return;

  if (seedPromise) return seedPromise;
  seedPromise = (async () => {
    try {
      const [tracks, videosRes, chaptersRes] = await Promise.all([
        idbGetAll<TrackDoc>('tracks'),
        dataService.queryDocuments<VideoDoc>('videos', { limit: 250 }),
        idbGetAll<any>('chapters'),
      ]);

      const subTracks = tracks.filter((t) => t.type === 'subtitle');
      const entries: Array<{
        videoId: string;
        trackId: string;
        language: string;
        cues: SubtitleCue[];
      }> = [];

      for (const tr of subTracks) {
        const raw = await resolveTrackVttText(tr);
        const cues = raw ? parseWebVtt(raw) : [];
        if (cues.length > 0) {
          entries.push({
            videoId: tr.videoId,
            trackId: tr.id,
            language: tr.language || 'id',
            cues,
          });
        }
      }

      // Also index structured fallback subtitle cues for videos that have generated chapter/transcript data
      const indexedVideoIds = new Set(entries.map((e) => e.videoId));
      const chaptersByVid = new Map<string, any[]>();
      for (const ch of chaptersRes) {
        const list = chaptersByVid.get(ch.videoId) || [];
        list.push(ch);
        chaptersByVid.set(ch.videoId, list);
      }

      for (const v of videosRes.docs) {
        if (indexedVideoIds.has(v.id)) continue;
        const item = toVideoItem(v, isSupportedLanguage(v.language) ? v.language : getActiveLanguage());
        const chs = chaptersByVid.get(v.id) || [];
        const fallbackCues = buildFallbackCuesFromVideo(item, chs, v.duration || 60);
        if (fallbackCues.length > 0) {
          entries.push({
            videoId: v.id,
            trackId: `auto_${v.id}`,
            language: v.language || 'id',
            cues: fallbackCues,
          });
        }
      }

      const built = buildInvertedIndexFromCues(entries);
      const now = new Date().toISOString();
      for (const [token, postings] of built.entries()) {
        const existing = await idbGet<SubtitleIndexDoc>('subtitle_index', token);
        const merged = [...(existing?.postings || []), ...postings];
        await idbPut('subtitle_index', {
          id: token,
          token,
          postings: merged,
          updatedAt: now,
        });
      }

      await idbPut('subtitle_index', {
        id: INDEX_META_DOC_ID,
        token: INDEX_META_DOC_ID,
        postings: [],
        seeded: true,
        updatedAt: now,
      });
    } finally {
      seedPromise = null;
    }
  })();

  return seedPromise;
}

export async function searchInsideVideos(
  query: string,
  language: Language = 'en',
  limit = 40
): Promise<InsideVideoSearchResult[]> {
  const clean = query.trim();
  if (!clean) return [];

  await ensureSubtitleIndexSeeded();

  const tokens = tokenizeSubtitleText(clean);
  if (tokens.length === 0) return [];

  // Load only relevant inverted-index buckets or fallback to prefix scan over index keys
  const needsPrefixScan = tokens.some((t) => t.length >= 3);
  const indexMap = new Map<string, SubtitleIndexPosting[]>();

  if (needsPrefixScan) {
    const allDocs = await idbGetAll<SubtitleIndexDoc>('subtitle_index');
    for (const d of allDocs) {
      if (d.id === INDEX_META_DOC_ID) continue;
      indexMap.set(d.id, d.postings || []);
    }
  } else {
    for (const tok of tokens) {
      const doc = await idbGet<SubtitleIndexDoc>('subtitle_index', tok);
      if (doc) indexMap.set(doc.id, doc.postings || []);
    }
  }

  const hits = queryInvertedSubtitleIndex(indexMap, clean, limit * 2);
  if (hits.length === 0) return [];

  const publicVideos = await getPublicVideoDocs({ type: 'all' });
  const videoMap = new Map(publicVideos.map((v) => [v.id, toVideoItem(v, language)]));

  const hydrated: InsideVideoSearchResult[] = [];
  for (const hit of hits) {
    if (isVideoHiddenByVaultSync(hit.videoId)) continue;
    const video = videoMap.get(hit.videoId);
    if (!video) continue;
    hydrated.push({
      ...hit,
      video,
    });
    if (hydrated.length >= limit) break;
  }

  return hydrated;
}
