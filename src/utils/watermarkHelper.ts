import { WatermarkPlacement } from '../config/settingsSchema';

/**
 * Applies user's S05-02 Image Watermark setting to an image Blob or HTMLCanvasElement
 * cleanly in-browser before download/share. Never touches original media playback.
 */
export async function applyImageWatermarkToBlob(
  sourceBlob: Blob,
  placement: WatermarkPlacement,
  watermarkText = 'KuroTube'
): Promise<Blob> {
  if (placement === 'disabled' || typeof document === 'undefined') {
    return sourceBlob;
  }

  const bitmapUrl = URL.createObjectURL(sourceBlob);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Failed to load image for watermark'));
      el.src = bitmapUrl;
    });

    const canvas = document.createElement('canvas');
    canvas.width = img.naturalWidth || img.width || 1080;
    canvas.height = img.naturalHeight || img.height || 1080;
    const ctx = canvas.getContext('2d');
    if (!ctx) return sourceBlob;

    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

    const fontSize = Math.max(16, Math.round(canvas.width * 0.032));
    ctx.font = `700 ${fontSize}px sans-serif`;
    ctx.textBaseline = 'middle';

    if (placement === 'center') {
      ctx.save();
      ctx.translate(canvas.width / 2, canvas.height / 2);
      ctx.rotate(-Math.PI / 12);
      ctx.textAlign = 'center';
      ctx.fillStyle = 'rgba(0, 4, 12, 0.36)';
      ctx.fillText(watermarkText, 2, 2);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.42)';
      ctx.fillText(watermarkText, 0, 0);
      ctx.restore();
    } else if (placement === 'right_bottom') {
      const padX = Math.round(canvas.width * 0.03);
      const padY = Math.round(canvas.height * 0.04);
      ctx.textAlign = 'right';
      ctx.fillStyle = 'rgba(0, 4, 12, 0.65)';
      ctx.fillText(watermarkText, canvas.width - padX + 2, canvas.height - padY + 2);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.fillText(watermarkText, canvas.width - padX, canvas.height - padY);
    }

    const mime = sourceBlob.type && sourceBlob.type.startsWith('image/') ? sourceBlob.type : 'image/png';
    return await new Promise<Blob>((resolve) => {
      canvas.toBlob((out) => resolve(out || sourceBlob), mime, 0.92);
    });
  } finally {
    URL.revokeObjectURL(bitmapUrl);
  }
}
