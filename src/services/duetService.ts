import { authService, dataService, storageService } from './index';
import { ensureCreatorChannel, buildSearchKeywords } from './studioService';
import {
  DuetLayoutMode,
  DuetSourceMeta,
  VideoDoc,
  VideoItem,
  VideoQuality,
} from '../types';
import { formatDurationSec, inferQualityFromDimensions } from '../utils/mediaProcessor';
import { lt } from '../i18n/langHelper';
import { enSeed } from '../i18n/locales/en';

export interface DuetBrowserSupport {
  supported: boolean;
  hasMediaDevices: boolean;
  hasMediaRecorder: boolean;
  hasCanvasCaptureStream: boolean;
  preferredMimeType: string;
  reasonKey?: 'noMediaDevices' | 'noMediaRecorder' | 'noCaptureStream';
  reasonId?: string;
  reasonEn?: string;
}

export function checkDuetBrowserSupport(): DuetBrowserSupport {
  const hasMediaDevices =
    typeof navigator !== 'undefined' &&
    Boolean(navigator.mediaDevices) &&
    typeof navigator.mediaDevices.getUserMedia === 'function';
  const hasMediaRecorder = typeof MediaRecorder !== 'undefined';
  const hasCanvasCaptureStream =
    typeof HTMLCanvasElement !== 'undefined' &&
    typeof HTMLCanvasElement.prototype.captureStream === 'function';

  let preferredMimeType = 'video/webm';
  if (hasMediaRecorder && typeof MediaRecorder.isTypeSupported === 'function') {
    const candidates = [
      'video/webm;codecs=vp9,opus',
      'video/webm;codecs=vp8,opus',
      'video/webm',
      'video/mp4',
    ];
    preferredMimeType = candidates.find((c) => MediaRecorder.isTypeSupported(c)) || 'video/webm';
  }

  const supported = hasMediaDevices && hasMediaRecorder && hasCanvasCaptureStream;
  return {
    supported,
    hasMediaDevices,
    hasMediaRecorder,
    hasCanvasCaptureStream,
    preferredMimeType,
    reasonKey: supported
      ? undefined
      : !hasMediaDevices
      ? 'noMediaDevices'
      : !hasMediaRecorder
      ? 'noMediaRecorder'
      : 'noCaptureStream',
    reasonId: supported
      ? undefined
      : !hasMediaDevices
      ? 'Peramban perangkat ini tidak menyediakan akses kamera/mikrofon (getUserMedia).'
      : !hasMediaRecorder
      ? 'Peramban tidak mendukung MediaRecorder untuk merekam komposisi duet.'
      : 'Peramban tidak mendukung canvas.captureStream untuk menggabungkan rekaman duet.',
    reasonEn: supported
      ? undefined
      : !hasMediaDevices
      ? enSeed.services.duetSupport.noMediaDevices
      : !hasMediaRecorder
      ? enSeed.services.duetSupport.noMediaRecorder
      : enSeed.services.duetSupport.noCaptureStream,
  };
}

/**
 * Authoritative creator-permission check for Reaction Duet.
 * Enforced in both service layer and UI.
 */
export function canDuetVideo(
  video: Pick<VideoDoc | VideoItem, 'allowDuets' | 'visibility' | 'moderationStatus'> | null | undefined
): boolean {
  if (!video) return false;
  if (video.allowDuets !== true) return false;
  if (video.visibility === 'private') return false;
  if (video.moderationStatus === 'removed') return false;
  return true;
}

export function clampDuetTrim(
  startSec: number,
  endSec: number,
  maxDurationSec: number
): { trimStartSec: number; trimEndSec: number; durationSec: number } {
  const safeMax = Math.max(1, Number(maxDurationSec) || 1);
  const s = Math.max(0, Math.min(safeMax - 0.5, Number(startSec) || 0));
  const e = Math.max(s + 0.5, Math.min(safeMax, Number(endSec) || safeMax));
  return {
    trimStartSec: Math.round(s * 10) / 10,
    trimEndSec: Math.round(e * 10) / 10,
    durationSec: Math.round((e - s) * 10) / 10,
  };
}

export function computeDuetSyncTargetTime(
  recordedSec: number,
  offsetMs: number,
  trimStartSec = 0
): number {
  return Math.max(0, trimStartSec + (Number(recordedSec) || 0) + (Number(offsetMs) || 0) / 1000);
}

export interface DuetCanvasRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export function computeDuetLayoutRects(
  layout: DuetLayoutMode,
  canvasWidth: number,
  canvasHeight: number
): { original: DuetCanvasRect; reaction: DuetCanvasRect } {
  if (layout === 'vertical') {
    const halfH = Math.floor(canvasHeight / 2);
    return {
      original: { x: 0, y: 0, width: canvasWidth, height: halfH },
      reaction: { x: 0, y: halfH, width: canvasWidth, height: canvasHeight - halfH },
    };
  }
  if (layout === 'pip') {
    const pipW = Math.round(canvasWidth * 0.3);
    const pipH = Math.round(canvasHeight * 0.32);
    const margin = Math.round(canvasWidth * 0.03);
    return {
      original: { x: 0, y: 0, width: canvasWidth, height: canvasHeight },
      reaction: {
        x: canvasWidth - pipW - margin,
        y: canvasHeight - pipH - margin,
        width: pipW,
        height: pipH,
      },
    };
  }
  // side_by_side
  const halfW = Math.floor(canvasWidth / 2);
  return {
    original: { x: 0, y: 0, width: halfW, height: canvasHeight },
    reaction: { x: halfW, y: 0, width: canvasWidth - halfW, height: canvasHeight },
  };
}

export function buildDuetAttributionMetadata(
  original: VideoDoc | VideoItem,
  layout: DuetLayoutMode,
  syncOffsetMs: number,
  trimStartSec: number,
  trimEndSec: number
): DuetSourceMeta {
  return {
    originalVideoId: original.id,
    originalTitle: original.title,
    originalChannelName: original.channelName,
    originalChannelId: original.channelId,
    originalThumbnailUrl: original.thumbnailUrl,
    layout,
    syncOffsetMs: Math.round(Number(syncOffsetMs) || 0),
    trimStartSec,
    trimEndSec,
  };
}

export async function publishReactionDuet(input: {
  originalVideoId: string;
  title: string;
  description?: string;
  recordedBlob: Blob;
  layout: DuetLayoutMode;
  syncOffsetMs: number;
  trimStartSec: number;
  trimEndSec: number;
  totalDurationSec: number;
  visibility?: 'public' | 'unlisted' | 'private';
}): Promise<VideoDoc> {
  const user = authService.getCurrentUser();
  if (!user || user.isBanned) {
    throw new Error(lt('Sign in with an active account to publish a Reaction Duet.', 'Masuk akun aktif untuk menerbitkan Reaction Duet.'));
  }

  // Enforce allowDuets at authoritative service/data layer
  const original = await dataService.getDocument<VideoDoc>('videos', input.originalVideoId);
  if (!original) {
    throw new Error(lt('Original source video not found.', 'Video sumber asli tidak ditemukan.'));
  }
  if (!canDuetVideo(original)) {
    throw new Error(lt('The original video creator disabled Reaction Duet permissions for this video.', 'Kreator video asli menonaktifkan izin Reaction Duet pada video ini.'));
  }
  if (!input.recordedBlob || input.recordedBlob.size <= 0) {
    throw new Error(lt('Duet recording file is empty or has not been recorded yet.', 'Berkas rekaman duet kosong atau belum direkam.'));
  }

  const channel = await ensureCreatorChannel();
  const trim = clampDuetTrim(
    input.trimStartSec,
    input.trimEndSec,
    Math.max(1, input.totalDurationSec || 1)
  );

  const duetId = `duet_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  const ext = input.recordedBlob.type.includes('mp4') ? 'mp4' : 'webm';
  const storagePath = `/uploads/duets/${user.id}/${duetId}.${ext}`;
  const uploaded = await storageService.uploadBlob(storagePath, input.recordedBlob);

  const isVertical = input.layout === 'vertical';
  const width = isVertical ? 720 : 1280;
  const height = isVertical ? 1280 : 720;
  const maxQ: VideoQuality = inferQualityFromDimensions(width, height);
  const now = new Date().toISOString();
  const cleanTitle =
    input.title.trim().slice(0, 100) || `Reaction Duet: ${original.title}`.slice(0, 100);
  const duetSource = buildDuetAttributionMetadata(
    original,
    input.layout,
    input.syncOffsetMs,
    trim.trimStartSec,
    trim.trimEndSec
  );

  const doc: VideoDoc = {
    id: duetId,
    channelId: channel.id,
    ownerUid: user.id,
    channelName: channel.title,
    channelHandle: channel.handle,
    channelAvatar: channel.avatarUrl,
    isVerified: channel.verified,
    title: cleanTitle,
    description:
      input.description?.trim() ||
      `Reaction Duet dari "${original.title}" oleh ${original.channelName}.`,
    thumbnailUrl: original.thumbnailUrl || channel.bannerUrl || './thumbnails/ch_banner_1.jpg',
    previewUrl: uploaded.downloadUrl,
    videoUrl: uploaded.downloadUrl,
    duration: Math.max(1, Math.round(trim.durationSec)),
    durationFormatted: formatDurationSec(trim.durationSec),
    category: original.category || 'Hiburan',
    zone: original.zone || 'anime',
    subCategory: isVertical ? 'shorts' : 'original',
    tags: Array.from(new Set(['duet', 'reaction', ...(original.tags || []).slice(0, 8)])),
    keywords: buildSearchKeywords(cleanTitle, ['duet', original.channelName], original.zone || 'anime', channel.title),
    visibility: input.visibility ?? 'public',
    language: original.language || 'id',
    license: 'original',
    allowComments: true,
    allowDanmaku: true,
    allowDislikes: true,
    allowCollaboration: false,
    allowRemix: false,
    allowDuets: false,
    allowClipping: true,
    allowCapture: true,
    isMadeForKids: Boolean(original.isMadeForKids),
    isAgeRestricted: Boolean(original.isAgeRestricted),
    isKidsSafe: Boolean(original.isKidsSafe),
    moderationStatus: 'approved',
    type: isVertical ? 'short' : 'video',
    qualities: ['360p', '480p', maxQ],
    maxQuality: maxQ,
    fps: 30,
    hasHdr: false,
    hasSubtitles: false,
    hasDubbing: false,
    isMusic: Boolean(original.isMusic),
    spoilerHeavy: Boolean(original.spoilerHeavy),
    viewsCount: 0,
    likesCount: 0,
    dislikesCount: 0,
    commentsCount: 0,
    status: 'ready',
    duetSource,
    isDemo: false,
    storagePaths: [storagePath],
    createdAt: now,
    updatedAt: now,
  };

  await dataService.setDocument('videos', duetId, doc);
  return doc;
}
