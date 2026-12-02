import { authService, dataService } from './index';
import { idbDelete, idbGet, idbGetAll } from './local/indexedDb';
import { enforceRateLimit } from '../utils/rateLimiter';
import { evaluateSpoilerProtection, getSpoilerSettings } from './spoilerGuardService';
import {
  ClipDoc,
  HighlightConfigDoc,
  HighlightLeaderboardEntry,
  HighlightVoteDoc,
  HighlightVotingWindowState,
  VideoDoc,
  VideoItem,
} from '../types';
import { lt } from '../i18n/langHelper';

export type HighlightVideoRef = Pick<VideoDoc, 'id'> & {
  ownerUid?: string;
  allowClipping?: boolean;
  spoilerHeavy?: boolean;
  moderationStatus?: VideoDoc['moderationStatus'];
};

export function isHighlightVotingOpen(
  config: HighlightConfigDoc,
  nowMs = Date.now()
): boolean {
  if (!config.enabled) return false;
  if (config.votingWindow === 'closed') return false;
  if (config.votingWindow === 'open' && config.votingEndsAt) {
    const endMs = Date.parse(config.votingEndsAt);
    if (Number.isFinite(endMs) && nowMs > endMs) return false;
  }
  return true;
}

export async function getHighlightConfig(video: HighlightVideoRef): Promise<HighlightConfigDoc> {
  const existing = await idbGet<HighlightConfigDoc>('highlight_configs', video.id).catch(() => null);
  if (existing) return existing;
  return {
    id: video.id,
    videoId: video.id,
    ownerUid: video.ownerUid || '',
    enabled: true,
    mode: 'auto',
    votingWindow: 'open',
    pinnedClipIds: [],
    curatedClipIds: [],
    updatedAt: new Date(0).toISOString(),
  };
}

export async function saveHighlightConfig(
  video: HighlightVideoRef,
  updates: Partial<Omit<HighlightConfigDoc, 'id' | 'videoId' | 'ownerUid'>>
): Promise<HighlightConfigDoc> {
  const user = authService.getCurrentUser();
  if (!user) throw new Error(lt('Sign in to configure Video Highlights.', 'Masuk akun untuk mengatur Highlight Video.'));
  if (video.ownerUid !== user.id && user.role !== 'admin') {
    throw new Error(lt('Only the video creator can manage Highlights.', 'Hanya kreator pemilik video yang dapat mengatur Highlight.'));
  }
  const current = await getHighlightConfig(video);
  const next: HighlightConfigDoc = {
    ...current,
    ...updates,
    id: video.id,
    videoId: video.id,
    ownerUid: video.ownerUid || current.ownerUid || user.id,
    pinnedClipIds: Array.from(new Set(updates.pinnedClipIds ?? current.pinnedClipIds)),
    curatedClipIds: Array.from(new Set(updates.curatedClipIds ?? current.curatedClipIds)),
    updatedAt: new Date().toISOString(),
  };
  await dataService.setDocument('highlight_configs', video.id, next);
  return next;
}

export async function restoreAutomaticHighlights(video: HighlightVideoRef): Promise<HighlightConfigDoc> {
  return saveHighlightConfig(video, {
    mode: 'auto',
    curatedClipIds: [],
  });
}

export async function toggleHighlightPinClip(
  video: HighlightVideoRef,
  clipId: string
): Promise<HighlightConfigDoc> {
  const cfg = await getHighlightConfig(video);
  const exists = cfg.pinnedClipIds.includes(clipId);
  const nextPinned = exists
    ? cfg.pinnedClipIds.filter((id) => id !== clipId)
    : [...cfg.pinnedClipIds, clipId];
  return saveHighlightConfig(video, { pinnedClipIds: nextPinned });
}

export async function setHighlightVotingWindow(
  video: HighlightVideoRef,
  votingWindow: HighlightVotingWindowState,
  votingEndsAt?: string
): Promise<HighlightConfigDoc> {
  return saveHighlightConfig(video, { votingWindow, votingEndsAt });
}

export async function castHighlightVote(
  videoId: string,
  clipId: string,
  nowMs = Date.now()
): Promise<{ voteDoc: HighlightVoteDoc }> {
  const user = authService.getCurrentUser();
  if (!user) throw new Error(lt('Sign in to vote for the best moment.', 'Masuk akun untuk memberikan vote momen terbaik.'));
  if (user.isBanned) throw new Error(lt('Your account is restricted from voting.', 'Akun dibatasi untuk memberikan vote.'));

  enforceRateLimit({
    key: `highlight_vote_${user.id}`,
    maxActions: 15,
    windowMs: 60_000,
    burstMaxActions: 5,
    burstWindowMs: 5_000,
    cooldownMs: 10_000,
    label: lt('highlight vote', 'vote highlight'),
  });

  const video = await idbGet<VideoDoc>('videos', videoId).catch(() => null);
  if (!video || (video as any).isHidden || (video as any).status === 'removed' || video.moderationStatus === 'removed') {
    throw new Error(lt('Video is unavailable for highlight voting.', 'Video tidak tersedia untuk voting highlight.'));
  }
  if (video.allowClipping === false) {
    throw new Error(lt('Clips & Highlights are disabled by the creator on this video.', 'Klip & Highlight dinonaktifkan oleh kreator pada video ini.'));
  }

  const config = await getHighlightConfig(video);
  if (!config.enabled) {
    throw new Error(lt('The Highlights tab is disabled for this video.', 'Tab Highlight dinonaktifkan untuk video ini.'));
  }
  if (!isHighlightVotingOpen(config, nowMs)) {
    throw new Error(lt('The voting period for best moments on this video is closed.', 'Periode voting momen terbaik untuk video ini sudah ditutup.'));
  }

  const clip = await idbGet<ClipDoc>('clips', clipId).catch(() => null);
  if (!clip || clip.videoId !== videoId || (clip as any).isHidden || (clip as any).status === 'removed' || (clip as any).moderationStatus === 'removed') {
    throw new Error(lt('Clip not found or hidden by moderation.', 'Klip tidak ditemukan atau telah disembunyikan moderasi.'));
  }

  const voteId = `${videoId}_${user.id}`;
  const nowIso = new Date(nowMs).toISOString();
  const existing = await idbGet<HighlightVoteDoc>('highlight_votes', voteId).catch(() => null);
  const voteDoc: HighlightVoteDoc = {
    id: voteId,
    videoId,
    clipId,
    uid: user.id,
    createdAt: existing?.createdAt || nowIso,
    updatedAt: nowIso,
  };
  await dataService.setDocument('highlight_votes', voteId, voteDoc);
  return { voteDoc };
}

export async function removeHighlightVote(videoId: string): Promise<void> {
  const user = authService.getCurrentUser();
  if (!user) throw new Error(lt('Sign in to remove your vote.', 'Masuk akun untuk membatalkan vote.'));
  await idbDelete('highlight_votes', `${videoId}_${user.id}`);
}

export async function getHighlightLeaderboard(
  video: HighlightVideoRef | VideoItem,
  options?: { maxReachedSec?: number; seriesId?: string; currentEpisodeIndex?: number; nowMs?: number }
): Promise<{
  config: HighlightConfigDoc;
  votingOpen: boolean;
  viewerVotedClipId: string | null;
  entries: HighlightLeaderboardEntry[];
}> {
  const currentUser = authService.getCurrentUser();
  const [config, allClips, allVotes] = await Promise.all([
    getHighlightConfig(video),
    idbGetAll<ClipDoc>('clips').catch(() => []),
    idbGetAll<HighlightVoteDoc>('highlight_votes').catch(() => []),
  ]);

  const votingOpen = isHighlightVotingOpen(config, options?.nowMs);
  if (!config.enabled || video.allowClipping === false) {
    return { config, votingOpen: false, viewerVotedClipId: null, entries: [] };
  }

  const eligibleClips = allClips.filter(
    (c) =>
      c.videoId === video.id &&
      !(c as any).isHidden &&
      (c as any).status !== 'removed' &&
      (c as any).moderationStatus !== 'removed'
  );

  const voteCounts = new Map<string, number>();
  let viewerVotedClipId: string | null = null;
  for (const v of allVotes) {
    if (v.videoId !== video.id) continue;
    voteCounts.set(v.clipId, (voteCounts.get(v.clipId) || 0) + 1);
    if (currentUser?.id && v.uid === currentUser.id) {
      viewerVotedClipId = v.clipId;
    }
  }

  const pinnedSet = new Set(config.pinnedClipIds || []);
  const curatedIndexMap = new Map<string, number>();
  (config.curatedClipIds || []).forEach((id, idx) => curatedIndexMap.set(id, idx));

  const sorted = [...eligibleClips].sort((a, b) => {
    const aPinned = pinnedSet.has(a.id) ? 0 : 1;
    const bPinned = pinnedSet.has(b.id) ? 0 : 1;
    if (aPinned !== bPinned) return aPinned - bPinned;

    if (config.mode === 'curated') {
      const idxA = curatedIndexMap.has(a.id) ? curatedIndexMap.get(a.id)! : Number.MAX_SAFE_INTEGER;
      const idxB = curatedIndexMap.has(b.id) ? curatedIndexMap.get(b.id)! : Number.MAX_SAFE_INTEGER;
      if (idxA !== idxB) return idxA - idxB;
    }

    const vDiff = (voteCounts.get(b.id) || 0) - (voteCounts.get(a.id) || 0);
    if (vDiff !== 0) return vDiff;

    const lDiff = (b.likesCount || 0) - (a.likesCount || 0);
    if (lDiff !== 0) return lDiff;

    const cDiff = Date.parse(a.createdAt || '') - Date.parse(b.createdAt || '');
    if (Number.isFinite(cDiff) && cDiff !== 0) return cDiff;

    return a.id.localeCompare(b.id);
  });

  const spoilerSettings = getSpoilerSettings();
  const entries: HighlightLeaderboardEntry[] = [];

  for (let i = 0; i < sorted.length; i++) {
    const clip = sorted[i];
    const votesCount = voteCounts.get(clip.id) || 0;
    const prev = entries[i - 1];
    const sameScoreAsPrev =
      Boolean(prev) &&
      config.mode === 'auto' &&
      prev.isPinned === pinnedSet.has(clip.id) &&
      prev.votesCount === votesCount &&
      (prev.clip.likesCount || 0) === (clip.likesCount || 0);

    const rank = sameScoreAsPrev ? prev.rank : i + 1;
    if (sameScoreAsPrev) {
      prev.isTied = true;
    }

    const spoilerEval = evaluateSpoilerProtection({
      settings: spoilerSettings,
      contentIsSpoiler: false,
      contentTimestampSec: clip.startSec,
      videoSpoilerHeavy: Boolean(video.spoilerHeavy),
      maxReachedSec: options?.maxReachedSec ?? 0,
      seriesId: options?.seriesId,
      currentEpisodeIndex: options?.currentEpisodeIndex,
      isManuallyRevealed: false,
    });

    const sourceMode: 'auto' | 'curated' =
      pinnedSet.has(clip.id) || (config.mode === 'curated' && curatedIndexMap.has(clip.id))
        ? 'curated'
        : 'auto';

    entries.push({
      clip,
      votesCount,
      rank,
      isTied: sameScoreAsPrev,
      isPinned: pinnedSet.has(clip.id),
      sourceMode,
      hasViewerVoted: viewerVotedClipId === clip.id,
      spoilerMasked: spoilerEval.shouldConceal,
    });
  }

  return {
    config,
    votingOpen,
    viewerVotedClipId,
    entries,
  };
}
