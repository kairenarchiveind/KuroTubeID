import { authService, dataService } from './index';
import { idbGet, idbGetAll, idbPut } from './local/indexedDb';
import { Language, MoodId, MoodVoteDoc, VideoDoc, VideoItem } from '../types';
import { getLocaleServices, normalizeLanguage, tx } from '../i18n';
import { enSeed } from '../i18n/locales/en';
import { useAppStore } from '../store/useAppStore';

export interface MoodDefinition {
  id: MoodId;
  labelId: string;
  labelEn: string;
  taglineId: string;
  taglineEn: string;
  accentHex: string;
  badgeBgClass: string;
  badgeBorderClass: string;
  badgeTextClass: string;
  iconKey:
    | 'coffee'
    | 'flame'
    | 'target'
    | 'sofa'
    | 'heart'
    | 'laugh'
    | 'moon'
    | 'graduation';
}

export const MOOD_DEFINITIONS: MoodDefinition[] = [
  {
    id: 'chill',
    labelId: 'Santai',
    labelEn: enSeed.services.moods.chill.label,
    taglineId: 'Ritme tenang untuk bersandar',
    taglineEn: enSeed.services.moods.chill.tagline,
    accentHex: '#38bdf8',
    badgeBgClass: 'bg-sky-500/15',
    badgeBorderClass: 'border-sky-400/40',
    badgeTextClass: 'text-sky-300',
    iconKey: 'coffee',
  },
  {
    id: 'hype',
    labelId: 'Membara',
    labelEn: enSeed.services.moods.hype.label,
    taglineId: 'Aksi cepat dan energi penuh',
    taglineEn: enSeed.services.moods.hype.tagline,
    accentHex: '#fb923c',
    badgeBgClass: 'bg-orange-500/15',
    badgeBorderClass: 'border-orange-400/40',
    badgeTextClass: 'text-orange-300',
    iconKey: 'flame',
  },
  {
    id: 'focus',
    labelId: 'Fokus',
    labelEn: enSeed.services.moods.focus.label,
    taglineId: 'Deep work, lofi, dan alur kerja',
    taglineEn: enSeed.services.moods.focus.tagline,
    accentHex: '#2dd4bf',
    badgeBgClass: 'bg-teal-500/15',
    badgeBorderClass: 'border-teal-400/40',
    badgeTextClass: 'text-teal-300',
    iconKey: 'target',
  },
  {
    id: 'cozy',
    labelId: 'Hangat',
    labelEn: enSeed.services.moods.cozy.label,
    taglineId: 'Nuansa nyaman dan menenangkan',
    taglineEn: enSeed.services.moods.cozy.tagline,
    accentHex: '#fbbf24',
    badgeBgClass: 'bg-amber-500/15',
    badgeBorderClass: 'border-amber-400/40',
    badgeTextClass: 'text-amber-300',
    iconKey: 'sofa',
  },
  {
    id: 'emotional',
    labelId: 'Menyentuh',
    labelEn: enSeed.services.moods.emotional.label,
    taglineId: 'Drama, kisah hati, dan momen haru',
    taglineEn: enSeed.services.moods.emotional.tagline,
    accentHex: '#f472b6',
    badgeBgClass: 'bg-pink-500/15',
    badgeBorderClass: 'border-pink-400/40',
    badgeTextClass: 'text-pink-300',
    iconKey: 'heart',
  },
  {
    id: 'funny',
    labelId: 'Komedi',
    labelEn: enSeed.services.moods.funny.label,
    taglineId: 'Tawa ringan dan momen kocak',
    taglineEn: enSeed.services.moods.funny.tagline,
    accentHex: '#a3e635',
    badgeBgClass: 'bg-lime-500/15',
    badgeBorderClass: 'border-lime-400/40',
    badgeTextClass: 'text-lime-300',
    iconKey: 'laugh',
  },
  {
    id: 'dark',
    labelId: 'Gelap',
    labelEn: enSeed.services.moods.dark.label,
    taglineId: 'Misteri, thriller, dan intensitas malam',
    taglineEn: enSeed.services.moods.dark.tagline,
    accentHex: '#a78bfa',
    badgeBgClass: 'bg-violet-500/15',
    badgeBorderClass: 'border-violet-400/40',
    badgeTextClass: 'text-violet-300',
    iconKey: 'moon',
  },
  {
    id: 'educational',
    labelId: 'Edukasi',
    labelEn: enSeed.services.moods.educational.label,
    taglineId: 'Wawasan baru, sains, dan breakdown',
    taglineEn: enSeed.services.moods.educational.tagline,
    accentHex: '#60a5fa',
    badgeBgClass: 'bg-blue-500/15',
    badgeBorderClass: 'border-blue-400/40',
    badgeTextClass: 'text-blue-300',
    iconKey: 'graduation',
  },
];

export const ALL_MOOD_IDS: MoodId[] = MOOD_DEFINITIONS.map((m) => m.id);

export function isValidMoodId(value: unknown): value is MoodId {
  return typeof value === 'string' && ALL_MOOD_IDS.includes(value as MoodId);
}

export function getMoodDefinition(mood?: MoodId | null): MoodDefinition | undefined {
  if (!mood) return undefined;
  return MOOD_DEFINITIONS.find((m) => m.id === mood);
}

export function getLocalizedMoodLabel(
  moodId: MoodId,
  language?: Language | string | null
): string {
  const norm = normalizeLanguage(language);
  const def = getMoodDefinition(moodId);
  const loc = getLocaleServices(norm).moods?.[moodId];
  return loc?.label || def?.labelEn || moodId;
}

export function getLocalizedMoodTagline(
  moodId: MoodId,
  language?: Language | string | null
): string {
  const norm = normalizeLanguage(language);
  const def = getMoodDefinition(moodId);
  const loc = getLocaleServices(norm).moods?.[moodId];
  return loc?.tagline || def?.taglineEn || '';
}

export function getLocalizedMoodDefinition(
  mood?: MoodId | null,
  language?: Language | string | null
): (MoodDefinition & { label: string; tagline: string }) | undefined {
  const def = getMoodDefinition(mood);
  if (!def) return undefined;
  const label = getLocalizedMoodLabel(def.id, language);
  const tagline = getLocalizedMoodTagline(def.id, language);
  return {
    ...def,
    label,
    tagline,
    labelEn: label,
    taglineEn: tagline,
  };
}

/**
 * Pure client-side local-hour suggestion without requesting device location permissions.
 */
export function getTimeOfDayMoodSuggestion(
  date: Date = new Date(),
  language?: Language | string | null
): {
  primaryMood: MoodId;
  secondaryMood: MoodId;
  periodLabelId: string;
  periodLabelEn: string;
} {
  const norm = normalizeLanguage(language);
  const periods = getLocaleServices(norm).moodPeriods;
  const hour = date.getHours();
  if (hour >= 5 && hour < 11) {
    return {
      primaryMood: 'focus',
      secondaryMood: 'cozy',
      periodLabelId: 'Pagi Produktif',
      periodLabelEn: periods.morning,
    };
  }
  if (hour >= 11 && hour < 17) {
    return {
      primaryMood: 'educational',
      secondaryMood: 'hype',
      periodLabelId: 'Siang Eksplorasi',
      periodLabelEn: periods.midday,
    };
  }
  if (hour >= 17 && hour < 22) {
    return {
      primaryMood: 'chill',
      secondaryMood: 'funny',
      periodLabelId: 'Sore Santai',
      periodLabelEn: periods.evening,
    };
  }
  return {
    primaryMood: 'cozy',
    secondaryMood: 'dark',
    periodLabelId: 'Malam Larut',
    periodLabelEn: periods.night,
  };
}

/**
 * Aggregates mood counts for a video across persisted community votes.
 */
export async function getVideoMoodStats(videoId: string): Promise<{
  counts: Partial<Record<MoodId, number>>;
  userVote: MoodId | null;
  topMood: MoodId | null;
}> {
  const user = authService.getCurrentUser();
  const [votesAll, videoDoc] = await Promise.all([
    idbGetAll<MoodVoteDoc>('mood_votes').catch(() => []),
    idbGet<VideoDoc>('videos', videoId).catch(() => null),
  ]);

  const counts: Partial<Record<MoodId, number>> = { ...(videoDoc?.moodCounts || {}) };
  // Recompute deterministically from actual vote records when present
  const videoVotes = votesAll.filter((v) => v.videoId === videoId && isValidMoodId(v.mood));
  if (videoVotes.length > 0) {
    const recomputed: Partial<Record<MoodId, number>> = {};
    for (const v of videoVotes) {
      recomputed[v.mood] = (recomputed[v.mood] || 0) + 1;
    }
    Object.assign(counts, recomputed);
    for (const key of Object.keys(counts) as MoodId[]) {
      if (!recomputed[key]) delete counts[key];
    }
  }

  let userVote: MoodId | null = null;
  if (user) {
    const mine = videoVotes.find((v) => v.uid === user.id);
    if (mine) userVote = mine.mood;
  }

  let topMood: MoodId | null = null;
  let bestCount = 0;
  for (const mood of ALL_MOOD_IDS) {
    const c = counts[mood] || 0;
    if (c > bestCount) {
      bestCount = c;
      topMood = mood;
    }
  }
  if (!topMood && videoDoc?.mood && isValidMoodId(videoDoc.mood)) {
    topMood = videoDoc.mood;
  }

  return { counts, userVote, topMood };
}

/**
 * Casts or updates the authenticated user's single vote (1 vote per user per video)
 * and updates the aggregated `moodCounts` on the VideoDoc.
 */
export async function castMoodVote(
  videoId: string,
  mood: MoodId
): Promise<{
  counts: Partial<Record<MoodId, number>>;
  userVote: MoodId;
  topMood: MoodId | null;
}> {
  const user = authService.getCurrentUser();
  if (!user) {
    throw new Error(
      tx(
        useAppStore.getState().language,
        'Sign in to vote on this video mood.',
        'Masuk ke akun untuk memberi suara mood video ini.'
      )
    );
  }
  if (!isValidMoodId(mood)) {
    throw new Error(
      tx(
        useAppStore.getState().language,
        'Invalid mood selection.',
        'Pilihan mood tidak valid.'
      )
    );
  }

  const voteId = `${videoId}_${user.id}`;
  const now = new Date().toISOString();
  const existing = await dataService.getDocument<MoodVoteDoc>('mood_votes', voteId);

  const voteDoc: MoodVoteDoc = {
    id: voteId,
    videoId,
    uid: user.id,
    mood,
    createdAt: existing?.createdAt || now,
    updatedAt: now,
  };
  await dataService.setDocument('mood_votes', voteId, voteDoc);

  // Recompute counts from source mood_votes records for exact consistency
  const votesAll = await idbGetAll<MoodVoteDoc>('mood_votes');
  const videoVotes = votesAll.filter((v) => v.videoId === videoId && isValidMoodId(v.mood));
  const counts: Partial<Record<MoodId, number>> = {};
  for (const v of videoVotes) {
    counts[v.mood] = (counts[v.mood] || 0) + 1;
  }

  const videoDoc = await idbGet<VideoDoc>('videos', videoId).catch(() => null);
  let topMood: MoodId | null = mood;
  let best = 0;
  for (const m of ALL_MOOD_IDS) {
    const val = counts[m] || 0;
    if (val > best) {
      best = val;
      topMood = m;
    }
  }

  if (videoDoc) {
    await idbPut('videos', {
      ...videoDoc,
      moodCounts: counts,
      mood: videoDoc.mood || topMood,
      updatedAt: now,
    });
  }

  return { counts, userVote: mood, topMood };
}

/**
 * Checks whether a video matches a mood (creator assignment OR leading community mood vote).
 */
export function videoMatchesMood(
  video: Pick<VideoDoc | VideoItem, 'mood' | 'moodCounts' | 'zone' | 'tags'>,
  mood: MoodId
): boolean {
  if (video.mood === mood) return true;
  const counts = video.moodCounts;
  if (counts) {
    const targetCount = counts[mood] || 0;
    if (targetCount > 0) {
      let maxCount = targetCount;
      for (const m of ALL_MOOD_IDS) {
        if ((counts[m] || 0) > maxCount) {
          maxCount = counts[m] || 0;
        }
      }
      if (targetCount >= maxCount) return true;
    }
  }
  return false;
}

/**
 * Picks a genuine unwatched video matching the target mood while avoiding immediate repeats.
 */
export function selectSurpriseVideoForMood<
  T extends Pick<VideoItem, 'id' | 'mood' | 'moodCounts' | 'zone' | 'tags' | 'title'>
>(params: {
  videos: T[];
  mood?: MoodId | null;
  watchedIds?: Set<string>;
  recentSurpriseIds?: string[];
  randomFn?: () => number;
}): T | null {
  const {
    videos,
    mood,
    watchedIds = new Set<string>(),
    recentSurpriseIds = [],
    randomFn = Math.random,
  } = params;

  if (!videos || videos.length === 0) return null;

  const recentSet = new Set(recentSurpriseIds.slice(-6));
  const poolBase = mood ? videos.filter((v) => videoMatchesMood(v, mood)) : videos;
  const effectivePool = poolBase.length > 0 ? poolBase : videos;

  const unwatchedFresh = effectivePool.filter((v) => !watchedIds.has(v.id) && !recentSet.has(v.id));
  if (unwatchedFresh.length > 0) {
    return unwatchedFresh[Math.floor(randomFn() * unwatchedFresh.length)];
  }

  const unwatchedAny = effectivePool.filter((v) => !watchedIds.has(v.id));
  if (unwatchedAny.length > 0) {
    return unwatchedAny[Math.floor(randomFn() * unwatchedAny.length)];
  }

  const nonRepeat = effectivePool.filter((v) => !recentSet.has(v.id));
  if (nonRepeat.length > 0) {
    return nonRepeat[Math.floor(randomFn() * nonRepeat.length)];
  }

  const fallbackDiff = effectivePool.filter((v) => v.id !== recentSurpriseIds[recentSurpriseIds.length - 1]);
  const finalPool = fallbackDiff.length > 0 ? fallbackDiff : effectivePool;
  return finalPool[Math.floor(randomFn() * finalPool.length)];
}
