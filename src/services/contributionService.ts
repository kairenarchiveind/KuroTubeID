import { authService, dataService, storageService } from './index';
import { idbGetAll, idbPut } from './local/indexedDb';
import { indexSubtitleTrack } from './subtitleSearchIndex';
import { subtitleFileToVtt } from '../utils/mediaProcessor';
import { recordGamificationAction } from './gamificationService';
import { submitReport } from './videoService';
import {
  ContributionRequestDoc,
  ContributionSubmissionDoc,
  ContributionType,
  TrackDoc,
  VideoDoc,
} from '../types';
import { lt, ltf } from '../i18n/langHelper';

const SUBTITLE_EXTENSIONS = ['vtt', 'srt', 'ass', 'ssa'] as const;
const AUDIO_EXTENSIONS = ['mp3', 'wav', 'ogg', 'webm', 'm4a', 'mp4'] as const;

export function getTrackExtension(fileName: string): string {
  return (fileName.split('.').pop() || '').trim().toLowerCase();
}

export async function submitTrackContribution(input: {
  videoId: string;
  type: ContributionType;
  language: string;
  label: string;
  fileName: string;
  blob: Blob;
  rawText?: string;
  notes?: string;
  requestId?: string;
  onProgress?: (pct: number) => void;
}): Promise<ContributionSubmissionDoc> {
  const user = authService.getCurrentUser();
  if (!user) throw new Error(lt('Please sign in first to submit a contribution.', 'Silakan masuk terlebih dahulu untuk mengirim kontribusi.'));
  if (user.isBanned) throw new Error(lt('Your account is currently restricted.', 'Akun Anda sedang dibatasi.'));

  const video = await dataService.getDocument<VideoDoc>('videos', input.videoId);
  if (!video) throw new Error(lt('Target video not found.', 'Video target tidak ditemukan.'));
  if (video.contributionsDisabled) {
    throw new Error(lt('The creator disabled community contributions for this video.', 'Kreator menonaktifkan kontribusi komunitas untuk video ini.'));
  }

  const ext = getTrackExtension(input.fileName);
  const lang = input.language.trim().toLowerCase();
  const label = input.label.trim();
  if (!lang || !label) {
    throw new Error(lt('Language and track label are required.', 'Bahasa dan label track wajib diisi.'));
  }

  let uploadBlob: Blob = input.blob;
  let previewVtt: string | undefined;
  let storedFormat: ContributionSubmissionDoc['format'];

  if (input.type === 'subtitle') {
    if (!SUBTITLE_EXTENSIONS.includes(ext as any)) {
      throw new Error(lt('Subtitle format must be .vtt, .srt, or .ass/.ssa.', 'Format subtitle harus .vtt, .srt, atau .ass/.ssa.'));
    }
    const textContent = input.rawText ?? (await input.blob.text());
    const converted = subtitleFileToVtt(input.fileName, textContent);
    if (converted.cueCount <= 0) {
      throw new Error(lt('Subtitle file has no valid dialogue cues.', 'Berkas subtitle tidak memiliki cue dialog yang valid.'));
    }
    previewVtt = converted.vtt;
    uploadBlob = new Blob([converted.vtt], { type: 'text/vtt' });
    storedFormat = ext === 'srt' ? 'srt' : ext === 'ass' || ext === 'ssa' ? 'ass' : 'vtt';
  } else {
    if (!AUDIO_EXTENSIONS.includes(ext as any) && !input.blob.type.startsWith('audio/')) {
      throw new Error(lt('Dubbing audio format must be .mp3, .wav, .ogg, .webm, .m4a, or .mp4.', 'Format audio dubbing harus .mp3, .wav, .ogg, .webm, .m4a, atau .mp4.'));
    }
    storedFormat = AUDIO_EXTENSIONS.includes(ext as any) ? (ext as any) : 'mp3';
  }

  input.onProgress?.(20);
  const submissionId = `ctrb_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
  const targetExt = input.type === 'subtitle' ? 'vtt' : storedFormat;
  const storagePath = `/uploads/contributions/${video.id}/${submissionId}.${targetExt}`;
  const uploaded = await storageService.uploadBlob(storagePath, uploadBlob);
  input.onProgress?.(80);

  // Version number increments across submissions targeting same video + type + language
  const existingSubs = (await idbGetAll<ContributionSubmissionDoc>('contribution_submissions')).filter(
    (s) => s.videoId === video.id && s.type === input.type && s.language.toLowerCase() === lang
  );
  const nextVersion = existingSubs.reduce((maxV, s) => Math.max(maxV, s.version || 1), 0) + 1;

  const now = new Date().toISOString();
  const doc: ContributionSubmissionDoc = {
    id: submissionId,
    videoId: video.id,
    videoTitle: video.title,
    videoOwnerUid: video.ownerUid,
    contributorUid: user.id,
    contributorName: user.displayName,
    contributorAvatar: user.avatarUrl || '',
    type: input.type,
    language: lang,
    label,
    format: storedFormat,
    storagePath,
    srcUrl: uploaded.downloadUrl,
    rawText: previewVtt,
    notes: input.notes?.trim() || undefined,
    version: nextVersion,
    status: 'pending',
    requestId: input.requestId,
    createdAt: now,
    updatedAt: now,
  };

  await dataService.createDocument('contribution_submissions', doc, submissionId);

  // Notify video creator
  if (video.ownerUid !== user.id) {
    await dataService.setDocument('notifications', `notif_ctrb_${submissionId}`, {
      recipientUid: video.ownerUid,
      senderName: user.displayName,
      senderAvatar: user.avatarUrl,
      title: lt('New Track Contribution Pending Review', 'Kontribusi Track Baru Menunggu Review'),
      message: lt(
        `${user.displayName} submitted ${input.type === 'subtitle' ? 'subtitles' : 'audio dubbing'} (${lang.toUpperCase()}) for "${video.title}"`,
        `${user.displayName} mengirim ${input.type === 'subtitle' ? 'subtitle' : 'dubbing audio'} (${lang.toUpperCase()}) untuk "${video.title}"`
      ),
      type: 'contribution',
      videoId: video.id,
      targetUrl: '/studio?tab=content',
      read: false,
      createdAt: now,
    }).catch(() => {});
  }

  input.onProgress?.(100);
  return doc;
}

export async function getContributionsForVideo(videoId: string): Promise<ContributionSubmissionDoc[]> {
  const all = await idbGetAll<ContributionSubmissionDoc>('contribution_submissions').catch(() => []);
  return all
    .filter((s) => s.videoId === videoId)
    .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
}

export async function getUserContributionSubmissions(uid?: string): Promise<ContributionSubmissionDoc[]> {
  const targetUid = uid || authService.getCurrentUser()?.id;
  if (!targetUid) return [];
  const all = await idbGetAll<ContributionSubmissionDoc>('contribution_submissions').catch(() => []);
  return all
    .filter((s) => s.contributorUid === targetUid)
    .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
}

export async function getCreatorContributionQueue(ownerUid?: string): Promise<ContributionSubmissionDoc[]> {
  const user = authService.getCurrentUser();
  const targetUid = ownerUid || user?.id;
  if (!targetUid) return [];

  const all = await idbGetAll<ContributionSubmissionDoc>('contribution_submissions').catch(() => []);
  return all
    .filter((s) => user?.role === 'admin' || s.videoOwnerUid === targetUid)
    .sort((a, b) => {
      if (a.status === 'pending' && b.status !== 'pending') return -1;
      if (b.status === 'pending' && a.status !== 'pending') return 1;
      return Date.parse(b.createdAt) - Date.parse(a.createdAt);
    });
}

export async function reviewContributionSubmission(input: {
  submissionId: string;
  decision: 'approved' | 'rejected';
  rejectionReason?: string;
}): Promise<ContributionSubmissionDoc> {
  const user = authService.getCurrentUser();
  if (!user) throw new Error(lt('Sign in to review contributions.', 'Masuk ke akun untuk meninjau kontribusi.'));

  const sub = await dataService.getDocument<ContributionSubmissionDoc>(
    'contribution_submissions',
    input.submissionId
  );
  if (!sub) throw new Error(lt('Contribution not found.', 'Kontribusi tidak ditemukan.'));
  if (sub.videoOwnerUid !== user.id && user.role !== 'admin') {
    throw new Error(lt('Only the video owner or an admin can approve/reject this contribution.', 'Hanya pemilik video atau admin yang dapat menyetujui/menolak kontribusi ini.'));
  }

  const now = new Date().toISOString();

  if (input.decision === 'rejected') {
    const reason = (input.rejectionReason || '').trim() || lt('Does not meet sync or audio quality standards yet.', 'Belum memenuhi standar sinkronisasi atau kualitas audio.');
    const updated: ContributionSubmissionDoc = {
      ...sub,
      status: 'rejected',
      rejectionReason: reason,
      reviewedByUid: user.id,
      reviewedAt: now,
      updatedAt: now,
    };
    await dataService.setDocument('contribution_submissions', sub.id, updated);

    if (sub.contributorUid !== user.id) {
      await dataService.setDocument('notifications', `notif_ctrb_rej_${sub.id}`, {
        recipientUid: sub.contributorUid,
        senderName: user.displayName,
        title: lt('Track Contribution Rejected', 'Kontribusi Track Ditolak'),
        message: lt(
          `Contribution "${sub.label}" on "${sub.videoTitle}" was rejected: ${reason}`,
          `Kontribusi "${sub.label}" pada "${sub.videoTitle}" ditolak: ${reason}`
        ),
        type: 'contribution',
        videoId: sub.videoId,
        targetUrl: '/contributions',
        read: false,
        createdAt: now,
      }).catch(() => {});
    }
    return updated;
  }

  // Idempotency guard: if already approved, return existing without creating duplicate track or EXP
  if (sub.status === 'approved' && sub.approvedTrackId) {
    return sub;
  }

  // Create attributed TrackDoc while preserving original creator tracks and prior version history
  const trackId = `trk_ctrb_${sub.id}`;
  const trackDoc: TrackDoc = {
    id: trackId,
    videoId: sub.videoId,
    type: sub.type,
    language: sub.language,
    label: `${sub.label} (v${sub.version} • @${sub.contributorName})`,
    srcUrl: sub.srcUrl,
    isDefault: false,
    format: sub.type === 'subtitle' ? 'vtt' : (sub.format === 'webm' || sub.format === 'wav' || sub.format === 'mp4' ? sub.format : 'webm'),
    isAiGenerated: false,
    isDemo: false,
    isCommunityContributed: true,
    contributorUid: sub.contributorUid,
    contributorName: sub.contributorName,
    contributionId: sub.id,
    version: sub.version,
    storagePath: sub.storagePath,
    createdAt: now,
  };

  await dataService.setDocument('tracks', trackId, trackDoc);

  // Index community subtitle cues so full-text search finds them too
  if (sub.type === 'subtitle' && sub.rawText) {
    await indexSubtitleTrack(trackDoc, sub.rawText).catch(() => {});
  }

  // Update Video capability flags non-destructively
  const video = await dataService.getDocument<VideoDoc>('videos', sub.videoId);
  if (video) {
    await idbPut('videos', {
      ...video,
      hasSubtitles: sub.type === 'subtitle' ? true : video.hasSubtitles,
      hasDubbing: sub.type === 'audio' ? true : video.hasDubbing,
      updatedAt: now,
    });
  }

  // Mark linked request fulfilled if present
  if (sub.requestId) {
    const reqDoc = await dataService.getDocument<ContributionRequestDoc>(
      'contribution_requests',
      sub.requestId
    ).catch(() => null);
    if (reqDoc && reqDoc.status !== 'fulfilled') {
      await dataService.setDocument('contribution_requests', reqDoc.id, {
        ...reqDoc,
        status: 'fulfilled',
        submissionId: sub.id,
        updatedAt: now,
      });
    }
  }

  // Grant EXP & Contributor badges once via trusted gamification RPC
  let expAwardedAt = sub.expAwardedAt;
  if (!expAwardedAt) {
    await recordGamificationAction('contribution_approved', {
      targetId: sub.id,
      recipientUid: sub.contributorUid,
    });
    expAwardedAt = now;
  }

  const approvedSub: ContributionSubmissionDoc = {
    ...sub,
    status: 'approved',
    rejectionReason: undefined,
    reviewedByUid: user.id,
    reviewedAt: now,
    approvedTrackId: trackId,
    expAwardedAt,
    updatedAt: now,
  };
  await dataService.setDocument('contribution_submissions', sub.id, approvedSub);

  if (sub.contributorUid !== user.id) {
    await dataService.setDocument('notifications', `notif_ctrb_app_${sub.id}`, {
      recipientUid: sub.contributorUid,
      senderName: user.displayName,
      title: lt('Track Contribution Approved! (+50 EXP)', 'Kontribusi Track Disetujui! (+50 EXP)'),
      message: lt(
        `Congrats! Your contribution "${sub.label}" for "${sub.videoTitle}" is now live (+50 EXP & +30 Coins).`,
        `Selamat! Kontribusi "${sub.label}" untuk "${sub.videoTitle}" kini aktif dan mendapat +50 EXP & +30 Koin.`
      ),
      type: 'contribution',
      videoId: sub.videoId,
      targetUrl: `/watch/${sub.videoId}`,
      read: false,
      createdAt: now,
    }).catch(() => {});
  }

  return approvedSub;
}

export async function getTrackVersionHistory(
  videoId: string,
  type: ContributionType,
  language: string
): Promise<ContributionSubmissionDoc[]> {
  const all = await idbGetAll<ContributionSubmissionDoc>('contribution_submissions').catch(() => []);
  return all
    .filter(
      (s) =>
        s.videoId === videoId &&
        s.type === type &&
        s.language.toLowerCase() === language.toLowerCase() &&
        s.status === 'approved'
    )
    .sort((a, b) => (b.version || 1) - (a.version || 1));
}

export async function toggleVideoContributionsDisabled(
  videoId: string,
  disabled: boolean
): Promise<VideoDoc> {
  const user = authService.getCurrentUser();
  if (!user) throw new Error(lt('Please sign in first.', 'Masuk ke akun terlebih dahulu.'));
  const video = await dataService.getDocument<VideoDoc>('videos', videoId);
  if (!video) throw new Error(lt('Video not found.', 'Video tidak ditemukan.'));
  if (video.ownerUid !== user.id && user.role !== 'admin') {
    throw new Error(lt('Only the video owner can change contribution permissions.', 'Hanya pemilik video yang dapat mengubah izin kontribusi.'));
  }
  const updated: VideoDoc = {
    ...video,
    contributionsDisabled: disabled,
    updatedAt: new Date().toISOString(),
  };
  await dataService.setDocument('videos', videoId, updated);
  return updated;
}

// =========================================================================
// Contribution Requests Board (Create, Upvote, Claim, Unclaim)
// =========================================================================

export async function listContributionRequests(opts?: {
  status?: 'all' | 'open' | 'claimed' | 'fulfilled';
  type?: 'all' | ContributionType;
}): Promise<ContributionRequestDoc[]> {
  const all = await idbGetAll<ContributionRequestDoc>('contribution_requests').catch(() => []);
  return all
    .filter((r) => {
      if (opts?.status && opts.status !== 'all' && r.status !== opts.status) return false;
      if (opts?.type && opts.type !== 'all' && r.type !== opts.type) return false;
      return true;
    })
    .sort((a, b) => (b.upvotes || 0) - (a.upvotes || 0) || Date.parse(b.createdAt) - Date.parse(a.createdAt));
}

export async function createContributionRequest(input: {
  videoId: string;
  type: ContributionType;
  language: string;
  note?: string;
}): Promise<ContributionRequestDoc> {
  const user = authService.getCurrentUser();
  if (!user) throw new Error(lt('Sign in to create a subtitle/dubbing request.', 'Masuk ke akun untuk membuat permintaan subtitle/dubbing.'));
  if (user.isBanned) throw new Error(lt('Account is restricted.', 'Akun sedang dibatasi.'));

  const video = await dataService.getDocument<VideoDoc>('videos', input.videoId);
  if (!video) throw new Error(lt('Video not found.', 'Video tidak ditemukan.'));
  if (video.contributionsDisabled) {
    throw new Error(lt('Contributions are disabled by the video owner.', 'Kontribusi dinonaktifkan oleh pemilik video.'));
  }

  const cleanLang = input.language.trim().toLowerCase();
  if (!cleanLang) throw new Error(lt('Language code is required.', 'Kode bahasa wajib dipilih.'));

  const existingAll = await idbGetAll<ContributionRequestDoc>('contribution_requests').catch(() => []);
  const dup = existingAll.find(
    (r) =>
      r.videoId === video.id &&
      r.type === input.type &&
      r.language.toLowerCase() === cleanLang &&
      r.status !== 'fulfilled'
  );
  if (dup) {
    throw new Error(
      ltf("aRequestForThisVideoAlready", "Permintaan {type} ({cleanLang}) untuk video ini sudah ada di papan permintaan.", { type: input.type, cleanLang: cleanLang.toUpperCase() })
    );
  }

  const now = new Date().toISOString();
  const doc: ContributionRequestDoc = {
    id: `creq_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    videoId: video.id,
    videoTitle: video.title,
    type: input.type,
    language: cleanLang,
    requesterUid: user.id,
    requesterName: user.displayName,
    note: input.note?.trim() || undefined,
    upvoterUids: [user.id],
    upvotes: 1,
    status: 'open',
    createdAt: now,
    updatedAt: now,
  };

  await dataService.createDocument('contribution_requests', doc, doc.id);
  return doc;
}

export async function toggleRequestUpvote(requestId: string): Promise<ContributionRequestDoc> {
  const user = authService.getCurrentUser();
  if (!user) throw new Error(lt('Sign in to upvote requests.', 'Masuk ke akun untuk memberi upvote permintaan.'));
  if (user.isBanned) throw new Error(lt('Account is restricted.', 'Akun sedang dibatasi.'));

  const req = await dataService.getDocument<ContributionRequestDoc>('contribution_requests', requestId);
  if (!req) throw new Error(lt('Request not found.', 'Permintaan tidak ditemukan.'));

  const upvoters = new Set(req.upvoterUids || []);
  if (upvoters.has(user.id)) {
    upvoters.delete(user.id);
  } else {
    upvoters.add(user.id);
  }

  const updated: ContributionRequestDoc = {
    ...req,
    upvoterUids: Array.from(upvoters),
    upvotes: upvoters.size,
    updatedAt: new Date().toISOString(),
  };
  await dataService.setDocument('contribution_requests', req.id, updated);
  return updated;
}

export async function claimContributionRequest(requestId: string): Promise<ContributionRequestDoc> {
  const user = authService.getCurrentUser();
  if (!user) throw new Error(lt('Sign in to claim requests.', 'Masuk ke akun untuk mengklaim permintaan.'));
  if (user.isBanned) throw new Error(lt('Account is restricted.', 'Akun sedang dibatasi.'));

  const req = await dataService.getDocument<ContributionRequestDoc>('contribution_requests', requestId);
  if (!req) throw new Error(lt('Request not found.', 'Permintaan tidak ditemukan.'));
  if (req.status === 'fulfilled') throw new Error(lt('This request has already been fulfilled.', 'Permintaan ini sudah terpenuhi.'));
  if (req.status === 'claimed' && req.claimedByUid && req.claimedByUid !== user.id) {
    throw new Error(
      ltf("thisRequestIsCurrentlyBeingWorked", "Permintaan ini sedang dikerjakan oleh {value1}.", { value1: lt(req.claimedByName || 'another contributor', req.claimedByName || 'kontributor lain') })
    );
  }

  const updated: ContributionRequestDoc = {
    ...req,
    status: 'claimed',
    claimedByUid: user.id,
    claimedByName: user.displayName,
    claimedAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  await dataService.setDocument('contribution_requests', req.id, updated);
  return updated;
}

export async function unclaimContributionRequest(requestId: string): Promise<ContributionRequestDoc> {
  const user = authService.getCurrentUser();
  if (!user) throw new Error(lt('Please sign in first.', 'Masuk ke akun terlebih dahulu.'));

  const req = await dataService.getDocument<ContributionRequestDoc>('contribution_requests', requestId);
  if (!req) throw new Error(lt('Request not found.', 'Permintaan tidak ditemukan.'));
  if (req.claimedByUid && req.claimedByUid !== user.id && user.role !== 'admin') {
    throw new Error(lt('Only the claimer or an admin can release this claim.', 'Hanya pengklaim atau admin yang dapat melepaskan klaim.'));
  }

  const updated: ContributionRequestDoc = {
    ...req,
    status: 'open',
    claimedByUid: undefined,
    claimedByName: undefined,
    claimedAt: undefined,
    updatedAt: new Date().toISOString(),
  };
  await dataService.setDocument('contribution_requests', req.id, updated);
  return updated;
}

export async function reportCommunityTrack(
  track: TrackDoc,
  reason: string,
  details: string
): Promise<void> {
  await submitReport('track', track.id, reason, details);
}
