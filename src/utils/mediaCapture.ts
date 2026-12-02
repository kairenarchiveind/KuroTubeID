import { lt } from '../i18n/langHelper';

export type FrameCaptureFormat = 'image/png' | 'image/webp';

export interface FrameCaptureResult {
  blob: Blob;
  dataUrl: string;
  width: number;
  height: number;
  timeSec: number;
  mimeType: FrameCaptureFormat;
}

export interface LoopCaptureResult {
  blob: Blob;
  url: string;
  durationSec: number;
  mimeType: string;
  extension: 'webm' | 'mp4';
}

function drawSubtitleBurnIn(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  subtitleText: string
) {
  const clean = subtitleText.trim();
  if (!clean) return;
  const fontSize = Math.max(16, Math.round(height * 0.042));
  ctx.save();
  ctx.font = `700 ${fontSize}px sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'bottom';

  const maxLineWidth = Math.max(160, width * 0.86);
  const rawLines = clean.split('\n');
  const wrappedLines: string[] = [];

  for (const rawLine of rawLines) {
    const words = rawLine.split(/\s+/).filter(Boolean);
    let current = '';
    for (const w of words) {
      const candidate = current ? `${current} ${w}` : w;
      if (ctx.measureText(candidate).width <= maxLineWidth) {
        current = candidate;
      } else {
        if (current) wrappedLines.push(current);
        current = w;
      }
    }
    if (current) wrappedLines.push(current);
  }

  const lines = wrappedLines.slice(-3);
  const lineHeight = Math.round(fontSize * 1.28);
  const padX = Math.round(fontSize * 0.65);
  const padY = Math.round(fontSize * 0.35);
  const bottomMargin = Math.round(height * 0.06);

  const maxWidth = Math.max(...lines.map((l) => ctx.measureText(l).width), 40);
  const boxW = Math.min(width - 24, maxWidth + padX * 2);
  const boxH = lines.length * lineHeight + padY * 2;
  const boxX = (width - boxW) / 2;
  const boxY = height - bottomMargin - boxH;

  ctx.fillStyle = 'rgba(0, 4, 12, 0.78)';
  ctx.beginPath();
  if (typeof ctx.roundRect === 'function') {
    ctx.roundRect(boxX, boxY, boxW, boxH, 10);
  } else {
    ctx.rect(boxX, boxY, boxW, boxH);
  }
  ctx.fill();

  ctx.fillStyle = '#ffffff';
  ctx.shadowColor = 'rgba(0, 0, 0, 0.9)';
  ctx.shadowBlur = 4;
  lines.forEach((line, i) => {
    const y = boxY + padY + (i + 1) * lineHeight - Math.round(fontSize * 0.22);
    ctx.fillText(line, width / 2, y, maxLineWidth);
  });
  ctx.restore();
}

export async function captureVideoFrame(opts: {
  videoEl: HTMLVideoElement;
  format?: FrameCaptureFormat;
  mirrorFlip?: boolean;
  subtitleText?: string | null;
  quality?: number;
}): Promise<FrameCaptureResult> {
  const { videoEl, format = 'image/png', mirrorFlip = false, subtitleText, quality = 0.92 } = opts;
  const width = videoEl.videoWidth || 1280;
  const height = videoEl.videoHeight || 720;

  if (width <= 0 || height <= 0) {
    throw new Error(lt('Video is not ready to capture.', 'Video belum siap untuk ditangkap.'));
  }

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error(lt('Canvas is unavailable.', 'Kanvas tidak tersedia.'));

  ctx.save();
  if (mirrorFlip) {
    ctx.translate(width, 0);
    ctx.scale(-1, 1);
  }
  ctx.drawImage(videoEl, 0, 0, width, height);
  ctx.restore();

  if (subtitleText && subtitleText.trim()) {
    drawSubtitleBurnIn(ctx, width, height, subtitleText);
  }

  let dataUrl = '';
  try {
    dataUrl = canvas.toDataURL(format, quality);
  } catch {
    throw new Error(
      lt(
        'Video source is restricted by CORS so the frame cannot be exported.',
        'Sumber video dibatasi CORS sehingga frame tidak dapat diekspor.'
      )
    );
  }

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (b) => {
        if (b) resolve(b);
        else reject(new Error(lt('Failed to create screenshot image file.', 'Gagal membuat berkas gambar tangkapan layar.')));
      },
      format,
      quality
    );
  });

  return {
    blob,
    dataUrl,
    width,
    height,
    timeSec: videoEl.currentTime || 0,
    mimeType: format,
  };
}

function pickSupportedRecorderMime(preferredContainer: 'webm' | 'mp4'): {
  mimeType: string;
  extension: 'webm' | 'mp4';
} {
  if (typeof MediaRecorder === 'undefined') {
    return { mimeType: 'video/webm', extension: 'webm' };
  }
  const mp4Candidates = ['video/mp4;codecs=avc1', 'video/mp4'];
  const webmCandidates = ['video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm'];
  const ordered = preferredContainer === 'mp4'
    ? [...mp4Candidates, ...webmCandidates]
    : [...webmCandidates, ...mp4Candidates];

  for (const mime of ordered) {
    try {
      if (MediaRecorder.isTypeSupported(mime)) {
        return {
          mimeType: mime,
          extension: mime.startsWith('video/mp4') ? 'mp4' : 'webm',
        };
      }
    } catch {}
  }
  return { mimeType: 'video/webm', extension: 'webm' };
}

export async function captureVideoLoop(opts: {
  videoEl: HTMLVideoElement;
  durationSec: number;
  mirrorFlip?: boolean;
  preferredContainer?: 'webm' | 'mp4';
  subtitleTextProvider?: (sec: number) => string | null;
  onProgress?: (ratio: number) => void;
}): Promise<LoopCaptureResult> {
  const {
    videoEl,
    mirrorFlip = false,
    preferredContainer = 'webm',
    subtitleTextProvider,
    onProgress,
  } = opts;
  const clampedDuration = Math.max(1, Math.min(5, Math.round(opts.durationSec || 3)));

  if (typeof MediaRecorder === 'undefined') {
    throw new Error(lt('MediaRecorder recording is not supported on this browser.', 'Perekaman MediaRecorder tidak didukung pada browser ini.'));
  }

  const srcW = videoEl.videoWidth || 640;
  const srcH = videoEl.videoHeight || 360;
  const maxW = 960;
  const scale = srcW > maxW ? maxW / srcW : 1;
  const width = Math.max(2, Math.round(srcW * scale));
  const height = Math.max(2, Math.round(srcH * scale));

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx || typeof canvas.captureStream !== 'function') {
    throw new Error(lt('Canvas stream is not supported on this device.', 'Canvas stream tidak didukung di perangkat ini.'));
  }

  const { mimeType, extension } = pickSupportedRecorderMime(preferredContainer);
  const stream = canvas.captureStream(24);
  const chunks: BlobPart[] = [];
  const recorder = new MediaRecorder(stream, { mimeType });

  recorder.ondataavailable = (ev) => {
    if (ev.data && ev.data.size > 0) {
      chunks.push(ev.data);
    }
  };

  const wasPaused = videoEl.paused;
  if (wasPaused) {
    try {
      await videoEl.play();
    } catch {}
  }

  return new Promise<LoopCaptureResult>((resolve, reject) => {
    const startMs = performance.now();
    const durationMs = clampedDuration * 1000;
    let rafId = 0;
    let stopped = false;

    const cleanup = () => {
      if (rafId) cancelAnimationFrame(rafId);
      stream.getTracks().forEach((t) => t.stop());
      if (wasPaused) {
        try {
          videoEl.pause();
        } catch {}
      }
    };

    recorder.onerror = () => {
      cleanup();
      reject(new Error(lt('Failed to record video loop.', 'Gagal merekam loop video.')));
    };

    recorder.onstop = () => {
      cleanup();
      const blob = new Blob(chunks, { type: mimeType });
      if (blob.size === 0) {
        reject(new Error(lt('Loop recording is empty. Make sure the video is playing and supports CORS.', 'Hasil rekaman loop kosong. Pastikan video sedang diputar dan mendukung CORS.')));
        return;
      }
      const url = URL.createObjectURL(blob);
      resolve({
        blob,
        url,
        durationSec: clampedDuration,
        mimeType,
        extension,
      });
    };

    const drawTick = () => {
      if (stopped) return;
      const elapsed = performance.now() - startMs;
      onProgress?.(Math.min(1, elapsed / durationMs));
      try {
        ctx.save();
        if (mirrorFlip) {
          ctx.translate(width, 0);
          ctx.scale(-1, 1);
        }
        ctx.drawImage(videoEl, 0, 0, width, height);
        ctx.restore();

        if (subtitleTextProvider) {
          const text = subtitleTextProvider(videoEl.currentTime || 0);
          if (text) drawSubtitleBurnIn(ctx, width, height, text);
        }
      } catch {
        stopped = true;
        try {
          recorder.stop();
        } catch {}
        cleanup();
        reject(new Error(lt('Video source does not allow canvas recording (CORS).', 'Sumber video tidak mengizinkan perekaman kanvas (CORS).')));
        return;
      }

      if (elapsed >= durationMs) {
        stopped = true;
        onProgress?.(1);
        try {
          recorder.stop();
        } catch {}
        return;
      }
      rafId = requestAnimationFrame(drawTick);
    };

    recorder.start(200);
    rafId = requestAnimationFrame(drawTick);
  });
}

export async function saveOrShareCapturedMedia(opts: {
  blob: Blob;
  filename: string;
  title?: string;
  mode: 'save' | 'share';
}): Promise<void> {
  const { blob, filename, title = 'KuroTube Capture', mode } = opts;

  if (mode === 'share' && typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      const file = new File([blob], filename, { type: blob.type || 'application/octet-stream' });
      const canShareFiles =
        typeof navigator.canShare !== 'function' || navigator.canShare({ files: [file] });
      if (canShareFiles) {
        await navigator.share({ title, files: [file] });
        return;
      }
    } catch (err: any) {
      if (err?.name === 'AbortError') return;
    }
  }

  // Fallback to native Android bridge or browser download
  if (typeof window !== 'undefined' && (window as any).AndroidPlayer?.saveMediaDataUrl) {
    try {
      const reader = new FileReader();
      const dataUrl = await new Promise<string>((res, rej) => {
        reader.onload = () => res(String(reader.result || ''));
        reader.onerror = () => rej(reader.error);
        reader.readAsDataURL(blob);
      });
      (window as any).AndroidPlayer.saveMediaDataUrl(dataUrl, filename);
      return;
    } catch {}
  }

  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}
