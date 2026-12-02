import type { SpriteSheetMeta, VideoQuality } from '../types';
import { lt, ltf } from '../i18n/langHelper';

export const ALLOWED_VIDEO_EXTENSIONS = ['.mp4', '.webm', '.mov', '.mkv', '.m4v', '.ogv'];
export const DEFAULT_MAX_VIDEO_BYTES = 1024 * 1024 * 1024; // 1 GB client guard

export interface VideoValidationResult {
  valid: boolean;
  error?: string;
  isDuplicateWarning?: boolean;
}

export function validateVideoFile(
  file: { name: string; type: string; size: number },
  maxBytes: number = DEFAULT_MAX_VIDEO_BYTES,
  existingQueue: { fileName: string; fileSizeBytes: number; status: string }[] = []
): VideoValidationResult {
  const nameLower = (file.name || '').toLowerCase().trim();
  const hasAllowedExt = ALLOWED_VIDEO_EXTENSIONS.some((ext) => nameLower.endsWith(ext));
  const hasVideoMime = typeof file.type === 'string' && file.type.startsWith('video/');

  if (!hasVideoMime && !hasAllowedExt) {
    const fallbackName = lt('file', 'berkas');
    return {
      valid: false,
      error: ltf(
        'formatNotSupportedMedia',
        'Format "{name}" tidak didukung. Gunakan MP4, WebM, MOV, MKV, atau M4V.',
        { name: file.name || fallbackName }
      ),
    };
  }

  if (!Number.isFinite(file.size) || file.size <= 0) {
    return {
      valid: false,
      error: ltf('fileZeroBytesMedia', 'Berkas "{name}" berukuran 0 byte atau rusak.', {
        name: file.name,
      }),
    };
  }

  if (file.size > maxBytes) {
    return {
      valid: false,
      error: ltf(
        'fileSizeExceedsLimitMedia',
        'Ukuran "{name}" ({size}) melebihi batas unggahan {maxSize}.',
        { name: file.name, size: formatBytes(file.size), maxSize: formatBytes(maxBytes) }
      ),
    };
  }

  const duplicate = existingQueue.some(
    (item) =>
      item.fileName === file.name &&
      item.fileSizeBytes === file.size &&
      item.status !== 'cancelled' &&
      item.status !== 'error'
  );

  if (duplicate) {
    return {
      valid: false,
      isDuplicateWarning: true,
      error: ltf(
        'fileAlreadyInQueueMedia',
        'Berkas "{name}" dengan ukuran yang sama sudah ada di antrean.',
        { name: file.name }
      ),
    };
  }

  return { valid: true };
}

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB', 'TB'];
  const idx = Math.min(units.length - 1, Math.floor(Math.log(bytes) / Math.log(1024)));
  const val = bytes / Math.pow(1024, idx);
  return `${val >= 10 || idx === 0 ? val.toFixed(0) : val.toFixed(1)} ${units[idx]}`;
}

export function formatEta(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds <= 0) return lt('Calculating...', 'Menghitung...');
  if (seconds < 60) return ltf('etaSecondsLeft', '{secs} dtk lagi', { secs: Math.ceil(seconds) });
  const mins = Math.floor(seconds / 60);
  const secs = Math.ceil(seconds % 60);
  if (mins < 60) return ltf('etaMinsSecs', '{mins} mnt {secs} dtk', { mins, secs });
  const hrs = Math.floor(mins / 60);
  return ltf('etaHoursMins', '{hours} jam {mins} mnt', { hours: hrs, mins: mins % 60 });
}

export function formatDurationSec(seconds: number): string {
  const safe = Math.max(0, Math.floor(Number.isFinite(seconds) ? seconds : 0));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  if (hrs > 0) {
    return `${hrs}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function detectAspectType(width: number, height: number): 'video' | 'short' {
  if (width > 0 && height > 0 && height > width * 1.05) {
    return 'short';
  }
  return 'video';
}

export function inferQualityFromDimensions(width: number, height: number): VideoQuality {
  const shortSide = Math.min(width || 0, height || 0);
  const longSide = Math.max(width || 0, height || 0);
  const metric = shortSide > 0 ? shortSide : longSide;
  if (metric >= 2100 || longSide >= 3800) return '2160p';
  if (metric >= 1400) return '1440p';
  if (metric >= 1000) return '1080p';
  if (metric >= 700) return '720p';
  if (metric >= 460) return '480p';
  if (metric >= 340) return '360p';
  if (metric >= 220) return '240p';
  return '144p';
}

export function detectCodecLabel(mimeType: string, fileName: string): string {
  const lowMime = (mimeType || '').toLowerCase();
  const lowName = (fileName || '').toLowerCase();
  if (lowMime.includes('av01') || lowMime.includes('av1')) return 'AV1';
  if (lowMime.includes('vp9')) return 'VP9';
  if (lowMime.includes('vp8')) return 'VP8';
  if (lowMime.includes('hev1') || lowMime.includes('hvc1') || lowMime.includes('hevc')) return 'HEVC (H.265)';
  if (lowMime.includes('avc1') || lowMime.includes('h264')) return 'H.264 / AVC';
  if (lowMime.includes('webm') || lowName.endsWith('.webm')) return 'WebM (VP8/VP9)';
  if (lowMime.includes('quicktime') || lowName.endsWith('.mov')) return 'MOV (H.264/HEVC)';
  if (lowName.endsWith('.mkv')) return 'Matroska (MKV)';
  if (lowMime.includes('mp4') || lowName.endsWith('.mp4') || lowName.endsWith('.m4v')) return 'MP4 (H.264/AAC)';
  return 'Video Stream';
}

function normalizeSrtTimeToVtt(ts: string): string {
  const clean = ts.trim().replace(',', '.');
  const parts = clean.split(':');
  if (parts.length === 2) {
    return `00:${parts[0].padStart(2, '0')}:${parts[1]}`;
  }
  if (parts.length === 3) {
    return `${parts[0].padStart(2, '0')}:${parts[1].padStart(2, '0')}:${parts[2]}`;
  }
  return clean;
}

export function parseSrtToVtt(srtText: string): string {
  const lines = srtText.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').split('\n');
  const out: string[] = ['WEBVTT', ''];
  let i = 0;

  while (i < lines.length) {
    const trimmed = lines[i].trim();
    if (!trimmed) {
      i += 1;
      continue;
    }
    // Optional numeric sequence line
    if (/^\d+$/.test(trimmed) && i + 1 < lines.length && lines[i + 1].includes('-->')) {
      i += 1;
    }
    const timeLine = (lines[i] || '').trim();
    if (timeLine.includes('-->')) {
      const arrowIdx = timeLine.indexOf('-->');
      const start = normalizeSrtTimeToVtt(timeLine.slice(0, arrowIdx));
      const endParts = timeLine.slice(arrowIdx + 3).trim().split(/\s+/);
      const end = normalizeSrtTimeToVtt(endParts[0] || '');
      const extra = endParts.slice(1).join(' ');
      out.push(`${start} --> ${end}${extra ? ` ${extra}` : ''}`);
      i += 1;
      while (i < lines.length && lines[i].trim() !== '') {
        out.push(lines[i].trim());
        i += 1;
      }
      out.push('');
    }
    i += 1;
  }

  return out.join('\n');
}

function assTimeToVtt(assTime: string): string {
  // ASS format: H:MM:SS.CC (centiseconds)
  const clean = assTime.trim();
  const match = clean.match(/^(\d+):(\d{1,2}):(\d{1,2})\.(\d{1,3})$/);
  if (!match) return '00:00:00.000';
  const h = match[1].padStart(2, '0');
  const m = match[2].padStart(2, '0');
  const s = match[3].padStart(2, '0');
  const frac = match[4].length === 2 ? `${match[4]}0` : match[4].padEnd(3, '0').slice(0, 3);
  return `${h}:${m}:${s}.${frac}`;
}

export function parseAssToVtt(assText: string): string {
  const lines = assText.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').split('\n');
  const out: string[] = ['WEBVTT', ''];
  let formatCols: string[] = ['Layer', 'Start', 'End', 'Style', 'Name', 'MarginL', 'MarginR', 'MarginV', 'Effect', 'Text'];

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (line.toLowerCase().startsWith('format:')) {
      formatCols = line
        .slice('format:'.length)
        .split(',')
        .map((c) => c.trim().toLowerCase());
      continue;
    }
    if (!line.toLowerCase().startsWith('dialogue:')) continue;

    const payload = line.slice('dialogue:'.length).trim();
    const parts: string[] = [];
    let cursor = 0;
    for (let c = 0; c < formatCols.length - 1; c += 1) {
      const commaIdx = payload.indexOf(',', cursor);
      if (commaIdx === -1) break;
      parts.push(payload.slice(cursor, commaIdx).trim());
      cursor = commaIdx + 1;
    }
    parts.push(payload.slice(cursor).trim());

    const startIdx = formatCols.indexOf('start');
    const endIdx = formatCols.indexOf('end');
    const textIdx = formatCols.indexOf('text');

    const startRaw = parts[startIdx !== -1 ? startIdx : 1] || '';
    const endRaw = parts[endIdx !== -1 ? endIdx : 2] || '';
    const textRaw = parts[textIdx !== -1 ? textIdx : 9] || '';

    const cleanedText = textRaw
      .replace(/\{[^}]*\}/g, '') // strip ASS style tags {\pos(...)}
      .replace(/\\N/g, '\n')
      .replace(/\\n/g, '\n')
      .replace(/\\h/g, ' ')
      .trim();

    if (cleanedText && startRaw && endRaw) {
      out.push(`${assTimeToVtt(startRaw)} --> ${assTimeToVtt(endRaw)}`);
      out.push(cleanedText);
      out.push('');
    }
  }

  return out.join('\n');
}

export function subtitleFileToVtt(
  fileName: string,
  content: string
): { vtt: string; format: 'vtt' | 'srt' | 'ass'; cueCount: number } {
  const lower = (fileName || '').toLowerCase();
  let format: 'vtt' | 'srt' | 'ass' = 'vtt';
  let vtt = content;

  if (lower.endsWith('.srt')) {
    format = 'srt';
    vtt = parseSrtToVtt(content);
  } else if (lower.endsWith('.ass') || lower.endsWith('.ssa')) {
    format = 'ass';
    vtt = parseAssToVtt(content);
  } else {
    vtt = content.replace(/^\uFEFF/, '');
    if (!vtt.trim().startsWith('WEBVTT')) {
      vtt = `WEBVTT\n\n${vtt}`;
    }
  }

  const cueCount = (vtt.match(/-->/g) || []).length;
  return { vtt, format, cueCount };
}

export interface ExtractedCandidateThumb {
  timeSec: number;
  label: string;
  blob: Blob;
}

export interface ExtractedVideoMediaInfo {
  durationSec: number;
  width: number;
  height: number;
  codec: string;
  fps: number;
  detectedType: 'video' | 'short';
  quality: VideoQuality;
  candidateThumbnails: ExtractedCandidateThumb[];
}

function seekVideoElement(video: HTMLVideoElement, targetSec: number, timeoutMs = 2500): Promise<boolean> {
  return new Promise((resolve) => {
    let settled = false;
    const finish = (ok: boolean) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      video.removeEventListener('seeked', onSeeked);
      video.removeEventListener('error', onErr);
      resolve(ok);
    };
    const onSeeked = () => finish(true);
    const onErr = () => finish(false);
    const timer = window.setTimeout(() => finish(false), timeoutMs);
    video.addEventListener('seeked', onSeeked, { once: true });
    video.addEventListener('error', onErr, { once: true });
    try {
      video.currentTime = Math.max(0, targetSec);
    } catch {
      finish(false);
    }
  });
}

function canvasToJpegBlob(canvas: HTMLCanvasElement, quality = 0.82): Promise<Blob | null> {
  return new Promise((resolve) => {
    try {
      canvas.toBlob((blob) => resolve(blob), 'image/jpeg', quality);
    } catch {
      resolve(null);
    }
  });
}

export async function extractVideoMetadataAndCandidates(
  file: File | Blob,
  fileName: string = 'video.mp4'
): Promise<ExtractedVideoMediaInfo> {
  const objectUrl = URL.createObjectURL(file);
  const video = document.createElement('video');
  video.muted = true;
  video.playsInline = true;
  video.preload = 'auto';

  try {
    await new Promise<void>((resolve, reject) => {
      let done = false;
      const timer = window.setTimeout(() => {
        if (!done) {
          done = true;
          reject(new Error(lt('Timed out reading video metadata or file is corrupted.', 'Waktu pembacaan metadata video habis atau berkas rusak.')));
        }
      }, 9000);

      video.onloadedmetadata = () => {
        if (!done) {
          done = true;
          window.clearTimeout(timer);
          resolve();
        }
      };
      video.onerror = () => {
        if (!done) {
          done = true;
          window.clearTimeout(timer);
          reject(new Error(lt('Video file could not be decoded by the browser player.', 'Berkas video tidak dapat didekode oleh pemutar browser.')));
        }
      };
      video.src = objectUrl;
    });

    const durationSec = Number.isFinite(video.duration) && video.duration > 0 ? Math.round(video.duration) : 0;
    const width = video.videoWidth || 1280;
    const height = video.videoHeight || 720;
    const detectedType = detectAspectType(width, height);
    const quality = inferQualityFromDimensions(width, height);
    const codec = detectCodecLabel(file.type, fileName);

    // Light FPS estimation if getVideoPlaybackQuality or requestVideoFrameCallback works quickly, fallback 30
    let fps = 30;
    try {
      const vq = (video as any).getVideoPlaybackQuality?.();
      if (vq && Number.isFinite(vq.totalVideoFrames) && vq.totalVideoFrames > 0 && durationSec > 0) {
        fps = Math.min(120, Math.max(24, Math.round(vq.totalVideoFrames / durationSec)));
      }
    } catch {}

    const ratios = durationSec > 4 ? [0.12, 0.35, 0.62, 0.85] : [0.25];
    const targetW = detectedType === 'short' ? 360 : 640;
    const targetH = Math.max(120, Math.round((targetW * height) / Math.max(1, width)));

    const canvas = document.createElement('canvas');
    canvas.width = targetW;
    canvas.height = targetH;
    const ctx = canvas.getContext('2d');

    const candidateThumbnails: ExtractedCandidateThumb[] = [];
    if (ctx) {
      for (const ratio of ratios) {
        const ts = Math.max(0.2, Math.min(Math.max(0.2, durationSec - 0.3), durationSec * ratio));
        const seekOk = await seekVideoElement(video, ts);
        if (!seekOk && candidateThumbnails.length > 0) continue;
        try {
          ctx.drawImage(video, 0, 0, targetW, targetH);
          const blob = await canvasToJpegBlob(canvas, 0.82);
          if (blob && blob.size > 0) {
            candidateThumbnails.push({
              timeSec: Math.round(ts),
              label: formatDurationSec(ts),
              blob,
            });
          }
        } catch {}
      }
    }

    return {
      durationSec,
      width,
      height,
      codec,
      fps,
      detectedType,
      quality,
      candidateThumbnails,
    };
  } finally {
    video.pause();
    video.removeAttribute('src');
    video.load();
    URL.revokeObjectURL(objectUrl);
  }
}

export async function generateSeekSpriteSheet(
  file: File | Blob,
  durationSec: number
): Promise<{ spriteBlob: Blob; spriteMeta: SpriteSheetMeta } | null> {
  if (!Number.isFinite(durationSec) || durationSec < 2) return null;

  const objectUrl = URL.createObjectURL(file);
  const video = document.createElement('video');
  video.muted = true;
  video.playsInline = true;
  video.preload = 'auto';

  const cols = 4;
  const rows = 4;
  const totalFrames = cols * rows;
  const frameWidth = 160;
  const frameHeight = 90;

  try {
    await new Promise<void>((resolve, reject) => {
      const timer = window.setTimeout(() => reject(new Error('timeout')), 7000);
      video.onloadedmetadata = () => {
        window.clearTimeout(timer);
        resolve();
      };
      video.onerror = () => {
        window.clearTimeout(timer);
        reject(new Error('decode error'));
      };
      video.src = objectUrl;
    });

    const canvas = document.createElement('canvas');
    canvas.width = cols * frameWidth;
    canvas.height = rows * frameHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    ctx.fillStyle = '#070a12';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const intervalSec = Math.max(0.5, durationSec / totalFrames);
    for (let i = 0; i < totalFrames; i += 1) {
      const ts = Math.min(Math.max(0.1, durationSec - 0.1), (i + 0.5) * intervalSec);
      const ok = await seekVideoElement(video, ts, 1500);
      if (!ok && i > 0) continue;
      const col = i % cols;
      const row = Math.floor(i / cols);
      try {
        ctx.drawImage(video, col * frameWidth, row * frameHeight, frameWidth, frameHeight);
      } catch {}
    }

    const spriteBlob = await canvasToJpegBlob(canvas, 0.72);
    if (!spriteBlob) return null;

    return {
      spriteBlob,
      spriteMeta: {
        cols,
        rows,
        frameWidth,
        frameHeight,
        intervalSec: Number(intervalSec.toFixed(2)),
        totalFrames,
      },
    };
  } catch {
    return null;
  } finally {
    video.pause();
    video.removeAttribute('src');
    video.load();
    URL.revokeObjectURL(objectUrl);
  }
}
