import { StorageService, StorageUploadProgress, ResumableUploadOptions } from '../types';
import { idbGet, idbPut, idbDelete, idbGetAll, idbDeleteWhere } from './indexedDb';
import { resolveImageCompressionOptions } from '../settingsService';
import { lt } from '../../i18n/langHelper';

const objectUrlCache = new Map<string, string>();
const inFlightResolutions = new Map<string, Promise<string>>();

export function isStorageRef(src?: string | null): boolean {
  return typeof src === 'string' && (src.startsWith('idb://') || src.startsWith('storage://'));
}

export function extractStoragePath(src: string): string {
  if (src.startsWith('idb://')) return src.slice('idb://'.length);
  if (src.startsWith('storage://')) return src.slice('storage://'.length);
  return src;
}

export function getCachedMediaUrl(src?: string | null): string {
  if (!src) return '';
  if (!isStorageRef(src)) return src;
  return objectUrlCache.get(src) || '';
}

export function invalidateResolvedUrlCache(prefix?: string) {
  for (const [key, blobUrl] of objectUrlCache.entries()) {
    if (!prefix || extractStoragePath(key).startsWith(prefix)) {
      try {
        URL.revokeObjectURL(blobUrl);
      } catch {}
      objectUrlCache.delete(key);
    }
  }
}

export class LocalStorageService implements StorageService {
  async uploadBlob(
    path: string,
    blob: Blob,
    onProgress?: (progress: StorageUploadProgress) => void
  ): Promise<{ downloadUrl: string; size: number; mimeType: string }> {
    const totalBytes = blob.size;
    const mimeType = blob.type || 'application/octet-stream';

    if (onProgress) {
      onProgress({ bytesTransferred: Math.floor(totalBytes * 0.4), totalBytes, progressPercent: 40 });
    }

    // Store only tiny non-demo icons/avatars (<= 16 KB) as dataUrl;
    // all /demo/ media and larger files use raw Blob + idb:// refs so metadata documents
    // (channels, users, banners, videos) never exceed the 64 KB Firestore document limit.
    const isTinyPublicImage =
      !path.startsWith('/demo/') &&
      !path.startsWith('demo/') &&
      mimeType.startsWith('image/') &&
      totalBytes <= 16 * 1024;
    const dataUrl = isTinyPublicImage ? await this.blobToDataUrl(blob) : undefined;

    await idbPut('blobs', {
      path,
      blob,
      dataUrl,
      size: totalBytes,
      mimeType,
      createdAt: new Date().toISOString()
    });

    const refUrl = `idb://${path}`;
    // Invalidate old cached object URL for same path if overwritten
    if (objectUrlCache.has(refUrl)) {
      try {
        URL.revokeObjectURL(objectUrlCache.get(refUrl)!);
      } catch {}
      objectUrlCache.delete(refUrl);
    }

    if (onProgress) {
      onProgress({ bytesTransferred: totalBytes, totalBytes, progressPercent: 100 });
    }

    return {
      downloadUrl: dataUrl || refUrl,
      size: totalBytes,
      mimeType
    };
  }

  async uploadBlobResumable(
    path: string,
    blob: Blob,
    options: ResumableUploadOptions
  ): Promise<{ downloadUrl: string; size: number; mimeType: string }> {
    const totalBytes = blob.size;
    if (totalBytes <= 0) {
      throw new Error(lt('Empty file (0 bytes). Please choose a valid video file.', 'Berkas kosong (0 byte). Pilih berkas video yang valid.'));
    }

    const mimeType = blob.type || 'application/octet-stream';
    const chunkSize = Math.max(128 * 1024, options.chunkSizeBytes || 256 * 1024);
    const totalChunks = Math.max(1, Math.ceil(totalBytes / chunkSize));
    const existingChunks = (await idbGetAll<any>('upload_chunks')).filter(
      (c) => c.uploadId === options.uploadId
    );
    const completedChunkSet = new Set<number>(existingChunks.map((c) => c.chunkIndex));
    const startedAt = Date.now();
    let initialBytes = 0;
    for (const c of existingChunks) {
      initialBytes += Number(c.size || 0);
    }

    let bytesTransferred = Math.min(totalBytes, initialBytes);
    options.onProgress?.({
      bytesTransferred,
      totalBytes,
      progressPercent: Math.min(99, Math.round((bytesTransferred / totalBytes) * 100)),
      speedBps: 0,
      etaSeconds: 0,
      chunkIndex: completedChunkSet.size,
      totalChunks,
    });

    for (let idx = 0; idx < totalChunks; idx += 1) {
      if (options.signal?.aborted) {
        const abortErr = new Error('UPLOAD_PAUSED');
        abortErr.name = 'AbortError';
        throw abortErr;
      }

      if (completedChunkSet.has(idx)) continue;

      const start = idx * chunkSize;
      const end = Math.min(totalBytes, start + chunkSize);
      const slice = blob.slice(start, end, mimeType);

      try {
        await idbPut('upload_chunks', {
          id: `${options.uploadId}_${idx}`,
          uploadId: options.uploadId,
          chunkIndex: idx,
          size: slice.size,
          chunk: slice,
          createdAt: new Date().toISOString(),
        });
      } catch (err: any) {
        if (err?.name === 'QuotaExceededError') {
          throw new Error(lt('Device storage quota is full. Delete local videos or old downloads and try again.', 'Kuota penyimpanan perangkat penuh. Hapus video lokal atau unduhan lama lalu coba lagi.'));
        }
        throw err;
      }

      bytesTransferred = Math.min(totalBytes, bytesTransferred + slice.size);
      const elapsedSec = Math.max(0.05, (Date.now() - startedAt) / 1000);
      const deltaBytes = Math.max(0, bytesTransferred - initialBytes);
      const speedBps = Math.round(deltaBytes / elapsedSec);
      const remaining = Math.max(0, totalBytes - bytesTransferred);
      const etaSeconds = speedBps > 0 ? Math.ceil(remaining / speedBps) : 0;

      options.onProgress?.({
        bytesTransferred,
        totalBytes,
        progressPercent: Math.min(99, Math.round((bytesTransferred / totalBytes) * 100)),
        speedBps,
        etaSeconds,
        chunkIndex: idx + 1,
        totalChunks,
      });

      // Small yield so UI pause/cancel stays responsive on large files
      await new Promise((r) => setTimeout(r, 18));
    }

    if (options.signal?.aborted) {
      const abortErr = new Error('UPLOAD_PAUSED');
      abortErr.name = 'AbortError';
      throw abortErr;
    }

    const storedParts = (await idbGetAll<any>('upload_chunks'))
      .filter((c) => c.uploadId === options.uploadId)
      .sort((a, b) => a.chunkIndex - b.chunkIndex)
      .map((c) => c.chunk as Blob);

    const assembledBlob = storedParts.length > 0 ? new Blob(storedParts, { type: mimeType }) : blob;
    try {
      await idbPut('blobs', {
        path,
        blob: assembledBlob,
        size: assembledBlob.size,
        mimeType,
        createdAt: new Date().toISOString(),
      });
    } catch (err: any) {
      if (err?.name === 'QuotaExceededError') {
        throw new Error(lt('Storage full while assembling video. Free up local space and retry.', 'Penyimpanan penuh saat menyusun akhir video. Kosongkan ruang lokal lalu ulangi.'));
      }
      throw err;
    }

    await this.clearResumableChunks(options.uploadId);

    const refUrl = `idb://${path}`;
    if (objectUrlCache.has(refUrl)) {
      try {
        URL.revokeObjectURL(objectUrlCache.get(refUrl)!);
      } catch {}
      objectUrlCache.delete(refUrl);
    }

    options.onProgress?.({
      bytesTransferred: totalBytes,
      totalBytes,
      progressPercent: 100,
      speedBps: 0,
      etaSeconds: 0,
      chunkIndex: totalChunks,
      totalChunks,
    });

    return {
      downloadUrl: refUrl,
      size: assembledBlob.size,
      mimeType,
    };
  }

  async clearResumableChunks(uploadId: string): Promise<void> {
    await idbDeleteWhere<any>('upload_chunks', (c) => c?.uploadId === uploadId, 'id');
  }

  async getStorageQuotaEstimate(): Promise<{ usageBytes: number; quotaBytes: number }> {
    try {
      if (typeof navigator !== 'undefined' && navigator.storage?.estimate) {
        const est = await navigator.storage.estimate();
        return {
          usageBytes: Number(est.usage || 0),
          quotaBytes: Number(est.quota || 0),
        };
      }
    } catch {}
    return { usageBytes: 0, quotaBytes: 0 };
  }

  async getBlob(path: string): Promise<Blob | null> {
    const cleanPath = extractStoragePath(path);
    const record = await idbGet<any>('blobs', cleanPath);
    if (!record) return null;
    if (record.blob instanceof Blob) return record.blob;
    if (record.dataUrl) return this.dataUrlToBlob(record.dataUrl);
    return null;
  }

  async resolveDownloadUrl(src?: string | null): Promise<string> {
    if (!src) return '';
    if (!isStorageRef(src)) return src;
    const cached = objectUrlCache.get(src);
    if (cached) return cached;

    const existingPromise = inFlightResolutions.get(src);
    if (existingPromise) return existingPromise;

    const promise = (async () => {
      try {
        const blob = await this.getBlob(src);
        if (!blob) return '';
        const url = URL.createObjectURL(blob);
        objectUrlCache.set(src, url);
        return url;
      } catch {
        return '';
      } finally {
        inFlightResolutions.delete(src);
      }
    })();

    inFlightResolutions.set(src, promise);
    return promise;
  }

  async deleteBlob(path: string): Promise<void> {
    const cleanPath = extractStoragePath(path);
    invalidateResolvedUrlCache(cleanPath);
    await idbDelete('blobs', cleanPath);
  }

  async listBlobsByPrefix(prefix: string): Promise<{ path: string; size: number; mimeType: string }[]> {
    const normalized = prefix.startsWith('/') ? prefix : `/${prefix}`;
    const altNormalized = normalized.slice(1);
    const all = await idbGetAll<any>('blobs');
    return all
      .filter((b) => typeof b?.path === 'string' && (b.path.startsWith(normalized) || b.path.startsWith(altNormalized)))
      .map((b) => ({ path: b.path, size: b.size || 0, mimeType: b.mimeType || 'application/octet-stream' }));
  }

  async deleteBlobsByPrefix(prefix: string): Promise<number> {
    const normalized = prefix.startsWith('/') ? prefix : `/${prefix}`;
    const altNormalized = normalized.slice(1);
    invalidateResolvedUrlCache(normalized);
    invalidateResolvedUrlCache(altNormalized);
    return idbDeleteWhere<any>(
      'blobs',
      (b) => typeof b?.path === 'string' && (b.path.startsWith(normalized) || b.path.startsWith(altNormalized)),
      'path'
    );
  }

  async compressImage(
    file: File | Blob,
    maxWidth: number,
    maxHeight: number,
    quality = 0.82
  ): Promise<Blob> {
    const isGif =
      file.type === 'image/gif' ||
      (file instanceof File && file.name.toLowerCase().endsWith('.gif'));
    if (isGif) {
      return file.type === 'image/gif' ? file : new Blob([file], { type: 'image/gif' });
    }

    const resolved = resolveImageCompressionOptions(maxWidth, maxHeight, quality);

    return new Promise((resolve, reject) => {
      const img = new Image();
      const url = URL.createObjectURL(file);

      img.onload = () => {
        URL.revokeObjectURL(url);
        let width = img.width;
        let height = img.height;

        if (width > resolved.maxWidth || height > resolved.maxHeight) {
          const ratio = Math.min(resolved.maxWidth / width, resolved.maxHeight / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(file);
          return;
        }

        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, 0, 0, width, height);

        canvas.toBlob(
          (compressedBlob) => {
            if (compressedBlob) {
              resolve(compressedBlob);
            } else {
              resolve(file);
            }
          },
          'image/jpeg',
          resolved.quality
        );
      };

      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error(lt('Failed to load image for compression', 'Gagal memuat gambar untuk kompresi')));
      };

      img.src = url;
    });
  }

  private blobToDataUrl(blob: Blob): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  }

  private dataUrlToBlob(dataUrl: string): Blob {
    const arr = dataUrl.split(',');
    const mime = arr[0].match(/:(.*?);/)?.[1] || 'image/jpeg';
    const bstr = atob(arr[1]);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);
    while (n--) {
      u8arr[n] = bstr.charCodeAt(n);
    }
    return new Blob([u8arr], { type: mime });
  }
}
