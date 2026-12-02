export type StudioCameraAcquireResult =
  | { ok: true; stream: MediaStream }
  | { ok: false; reason: 'denied' | 'unavailable'; message: string };

export async function acquireStudioCameraStream(
  facingMode: 'user' | 'environment',
  options?: {
    wantAudio?: boolean;
    noiseSuppression?: boolean;
  }
): Promise<StudioCameraAcquireResult> {
  if (
    typeof navigator === 'undefined' ||
    !navigator.mediaDevices ||
    typeof navigator.mediaDevices.getUserMedia !== 'function'
  ) {
    return {
      ok: false,
      reason: 'unavailable',
      message: 'Peramban perangkat ini tidak mendukung akses kamera langsung.',
    };
  }

  const wantAudio = options?.wantAudio ?? true;
  const noiseSuppression = options?.noiseSuppression ?? true;

  const androidHasCamera =
    typeof window !== 'undefined' &&
    typeof window.AndroidPermission?.hasCameraPermission === 'function'
      ? window.AndroidPermission.hasCameraPermission()
      : true;

  const androidHasAudio =
    typeof window !== 'undefined' &&
    typeof window.AndroidPermission?.hasAudioPermission === 'function'
      ? window.AndroidPermission.hasAudioPermission()
      : true;

  const audioConstraint: MediaTrackConstraints | boolean =
    wantAudio && androidHasAudio
      ? { echoCancellation: noiseSuppression, noiseSuppression }
      : false;

  const constraintCandidates: MediaStreamConstraints[] = [
    {
      video: {
        facingMode: { ideal: facingMode },
        width: { ideal: 1280 },
        height: { ideal: 720 },
      },
      audio: audioConstraint,
    },
    {
      video: { facingMode: { ideal: facingMode } },
      audio: wantAudio && androidHasAudio,
    },
    {
      video: { facingMode: { ideal: facingMode } },
      audio: false,
    },
    {
      video: true,
      audio: false,
    },
  ];

  let lastErrorName = '';
  for (const constraints of constraintCandidates) {
    try {
      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      if (stream && stream.getVideoTracks().length > 0) {
        return { ok: true, stream };
      }
      stream.getTracks().forEach((t) => t.stop());
    } catch (err: any) {
      lastErrorName = String(err?.name || '');
      if (
        lastErrorName === 'NotAllowedError' ||
        lastErrorName === 'PermissionDeniedError' ||
        !androidHasCamera
      ) {
        return {
          ok: false,
          reason: 'denied',
          message: 'Izin kamera atau mikrofon belum diberikan pada perangkat.',
        };
      }
    }
  }

  if (!androidHasCamera) {
    return {
      ok: false,
      reason: 'denied',
      message: 'Izin kamera belum diaktifkan pada perangkat.',
    };
  }

  return {
    ok: false,
    reason: 'unavailable',
    message: 'Kamera sedang digunakan aplikasi lain atau tidak tersedia.',
  };
}

export async function applyHardwareTorch(
  stream: MediaStream | null,
  enabled: boolean
): Promise<boolean> {
  if (!stream) return false;
  const videoTrack = stream.getVideoTracks()[0];
  if (!videoTrack || typeof videoTrack.applyConstraints !== 'function') return false;
  try {
    const caps =
      typeof videoTrack.getCapabilities === 'function'
        ? (videoTrack.getCapabilities() as MediaTrackCapabilities & { torch?: boolean })
        : undefined;
    if (caps && caps.torch === false) return false;
    await videoTrack.applyConstraints({
      advanced: [{ torch: enabled } as MediaTrackConstraintSet],
    });
    return true;
  } catch {
    return false;
  }
}

export async function applyLightingExposure(
  stream: MediaStream | null,
  boostLevel: 0 | 1 | 2
): Promise<void> {
  if (!stream) return;
  const videoTrack = stream.getVideoTracks()[0];
  if (!videoTrack || typeof videoTrack.applyConstraints !== 'function') return;
  try {
    const caps =
      typeof videoTrack.getCapabilities === 'function'
        ? (videoTrack.getCapabilities() as MediaTrackCapabilities & {
            exposureCompensation?: { min?: number; max?: number };
          })
        : undefined;
    if (!caps?.exposureCompensation) return;
    const maxExp = caps.exposureCompensation.max ?? 0;
    const targetExp = boostLevel === 0 ? 0 : boostLevel === 1 ? maxExp * 0.45 : maxExp * 0.85;
    await videoTrack.applyConstraints({
      advanced: [{ exposureCompensation: targetExp } as MediaTrackConstraintSet],
    });
  } catch {}
}
