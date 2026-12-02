import { authService, dataService, storageService } from './index';
import {
  PreflightCapabilityStatus,
  PreflightFinding,
  PreflightMetricSummary,
  PreflightReportDoc,
  TrackDoc,
  VideoDoc,
} from '../types';
import { parseWebVtt } from '../components/video/subtitleAndTranslate';
import { subtitleFileToVtt } from '../utils/mediaProcessor';
import { acquireSharedAudioContext, releaseSharedAudioContext } from '../utils/sharedAudioContext';
import { tx } from '../i18n';
import { useAppStore } from '../store/useAppStore';

const tSvc = (en: string, id: string) => tx(useAppStore.getState().language, en, id);

export const PREFLIGHT_QA_THRESHOLDS = {
  loudnessTooLoudDbfs: -8,
  loudnessTooQuietDbfs: -30,
  clippingSampleThreshold: 0.99,
  clippingRatioWarn: 0.005, // 0.5%
  silenceThresholdDbfs: -50,
  silenceMinDurationSec: 4,
  blackFrameLumaThreshold: 16, // ITU-R BT.709 (0..255)
  blackFrameRatioWarn: 0.35,
  maxSampledVideoFrames: 10,
  maxAudioDecodeBytes: 64 * 1024 * 1024, // 64 MB guard for low-memory browsers
  durationDeltaWarnSec: 2,
  subtitleMaxCpsWarn: 25,
  subtitleLongGapSec: 30,
  subtitleOutOfRangeToleranceSec: 1.5,
  thumbnailMinWidth: 640,
  thumbnailMinHeight: 360,
  thumbnailAspectTolerance: 0.14,
  thumbnailMinContrastStdDev: 18,
} as const;

export type PreflightStepKey =
  | 'metadata'
  | 'thumbnail'
  | 'subtitles'
  | 'audio'
  | 'video'
  | 'saving';

export interface PreflightProgressUpdate {
  step: PreflightStepKey;
  label: string;
  percent: number;
}

export interface PreflightRunInput {
  video: VideoDoc;
  titleOverride?: string;
  thumbnailUrlOverride?: string;
  customThumbBlob?: Blob | null;
  tracks: TrackDoc[];
  isShortOverride?: boolean;
  onProgress?: (update: PreflightProgressUpdate) => void;
  signal?: AbortSignal;
}

export interface PublishGateResult {
  allowed: boolean;
  reason: string;
  requiresQaRun: boolean;
  isStale: boolean;
  needsWarningAck: boolean;
  criticalCount: number;
  warningCount: number;
  informationalCount: number;
}

function stableHash32(input: string): string {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16).padStart(8, '0');
}

export function computePreflightFingerprint(params: {
  videoId: string;
  videoUrl?: string;
  title: string;
  thumbnailUrl?: string;
  customThumbBlob?: Blob | null;
  tracks: TrackDoc[];
  isShort?: boolean;
}): string {
  const trackSig = [...(params.tracks || [])]
    .sort((a, b) => a.id.localeCompare(b.id))
    .map((t) => `${t.id}:${t.type}:${t.language}:${t.srcUrl}:${t.rawText?.length || 0}`)
    .join('|');
  const customThumbSig = params.customThumbBlob
    ? `blob:${params.customThumbBlob.size}:${params.customThumbBlob.type}`
    : '';
  const raw = [
    params.videoId,
    params.videoUrl || '',
    params.title.trim(),
    params.thumbnailUrl || '',
    customThumbSig,
    params.isShort ? 'short' : 'video',
    trackSig,
  ].join('::');
  return `pf_${stableHash32(raw)}`;
}

function throwIfAborted(signal?: AbortSignal): void {
  if (signal?.aborted) {
    const err = new Error('PREFLIGHT_CANCELLED');
    err.name = 'AbortError';
    throw err;
  }
}

function yieldMainThread(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, 0));
}

function parseRawTimestampSeconds(raw: string): number {
  const clean = raw.trim().replace(',', '.');
  if (!clean) return NaN;
  const parts = clean.split(':');
  if (parts.length === 3) {
    const h = Number(parts[0]);
    const m = Number(parts[1]);
    const s = Number(parts[2]);
    return Number.isFinite(h) && Number.isFinite(m) && Number.isFinite(s)
      ? h * 3600 + m * 60 + s
      : NaN;
  }
  if (parts.length === 2) {
    const m = Number(parts[0]);
    const s = Number(parts[1]);
    return Number.isFinite(m) && Number.isFinite(s) ? m * 60 + s : NaN;
  }
  return NaN;
}

export function analyzeSubtitleTrackQa(params: {
  trackId: string;
  label: string;
  language: string;
  fileName?: string;
  rawContent: string;
  videoDurationSec?: number;
}): PreflightFinding[] {
  const findings: PreflightFinding[] = [];
  const asset = `Subtitle ${params.label || params.language.toUpperCase()}`;
  const trimmed = (params.rawContent || '').trim();
  if (!trimmed) {
    findings.push({
      id: `sub_empty_${params.trackId}`,
      category: 'subtitle',
      severity: 'critical',
      title: tSvc('Subtitle file is empty', 'Berkas subtitle kosong'),
      description: tSvc(
        `${asset} does not contain any text or timestamp cues.`,
        `${asset} tidak berisi teks atau cue timestamp apa pun.`
      ),
      affectedAsset: asset,
      fixHint: tSvc(
        'Upload a VTT/SRT/ASS file containing at least one dialogue line or remove this empty track.',
        'Unggah file VTT/SRT/ASS yang berisi minimal satu dialog atau hapus track kosong ini.'
      ),
    });
    return findings;
  }

  let vttText = trimmed;
  if (params.fileName && !params.fileName.toLowerCase().endsWith('.vtt')) {
    vttText = subtitleFileToVtt(params.fileName, trimmed).vtt;
  } else if (!trimmed.startsWith('WEBVTT') && /\d{2}:\d{2}:\d{2},\d{3}/.test(trimmed)) {
    vttText = subtitleFileToVtt('sub.srt', trimmed).vtt;
  }

  // Inspect raw timestamp lines BEFORE parseWebVtt auto-normalizes overlaps/bad cues
  const lines = vttText.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').split('\n');
  const rawRanges: { startSec: number; endSec: number; text: string }[] = [];
  let malformedCount = 0;

  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i].trim();
    if (!line.includes('-->')) continue;
    const arrowIdx = line.indexOf('-->');
    const startRaw = line.slice(0, arrowIdx).trim();
    const endRaw = line.slice(arrowIdx + 3).trim().split(/\s+/)[0] || '';
    const startSec = parseRawTimestampSeconds(startRaw);
    const endSec = parseRawTimestampSeconds(endRaw);

    const textLines: string[] = [];
    let j = i + 1;
    while (j < lines.length && lines[j].trim() !== '') {
      textLines.push(lines[j].trim());
      j += 1;
    }
    i = j;

    if (!Number.isFinite(startSec) || !Number.isFinite(endSec) || startSec < 0 || endSec <= startSec) {
      malformedCount += 1;
      continue;
    }
    rawRanges.push({
      startSec,
      endSec,
      text: textLines.join(' ').replace(/<[^>]+>/g, '').trim(),
    });
  }

  const parsedCues = parseWebVtt(vttText);
  if (rawRanges.length === 0 && parsedCues.length === 0) {
    findings.push({
      id: `sub_corrupt_${params.trackId}`,
      category: 'subtitle',
      severity: 'critical',
      title: tSvc(
        'Invalid subtitle format or timestamps',
        'Format atau timestamp subtitle tidak valid'
      ),
      description: tSvc(
        `${asset} has no valid timestamp cues readable by the player.`,
        `${asset} tidak memiliki cue timestamp valid yang bisa dibaca pemutar.`
      ),
      affectedAsset: asset,
      fixHint: tSvc(
        'Check the WEBVTT/SRT format (e.g., 00:00:01.000 --> 00:00:04.000) and re-upload.',
        'Periksa format WEBVTT/SRT (contoh: 00:00:01.000 --> 00:00:04.000) dan unggah ulang.'
      ),
    });
    return findings;
  }

  if (malformedCount > 0) {
    findings.push({
      id: `sub_malformed_${params.trackId}`,
      category: 'subtitle',
      severity: 'warning',
      title: tSvc(
        `${malformedCount} malformed subtitle cues skipped`,
        `${malformedCount} cue subtitle malformed dilewati`
      ),
      description: tSvc(
        `Some timestamps in ${asset} are negative, reversed (end <= start), or invalid.`,
        `Sebagian timestamp pada ${asset} bernilai negatif, terbalik (end <= start), atau tidak valid.`
      ),
      affectedAsset: asset,
      fixHint: tSvc(
        'Fix the problematic timestamp lines so dialogue is not lost during playback.',
        'Perbaiki baris timestamp yang bermasalah agar dialog tidak hilang saat diputar.'
      ),
    });
  }

  const sortedRaw = [...rawRanges].sort((a, b) => a.startSec - b.startSec || a.endSec - b.endSec);
  let overlapCount = 0;
  let firstOverlapRange: [number, number] | undefined;
  let fastCpsCount = 0;
  let firstFastRange: [number, number] | undefined;
  let maxGapSec = 0;
  let longestGapRange: [number, number] | undefined;
  let outOfRangeCount = 0;
  let firstOutRange: [number, number] | undefined;

  for (let i = 0; i < sortedRaw.length; i += 1) {
    const cue = sortedRaw[i];
    const dur = Math.max(0.05, cue.endSec - cue.startSec);
    const cps = cue.text.length / dur;
    if (cps > PREFLIGHT_QA_THRESHOLDS.subtitleMaxCpsWarn && cue.text.length >= 12) {
      fastCpsCount += 1;
      if (!firstFastRange) firstFastRange = [cue.startSec, cue.endSec];
    }
    if (
      params.videoDurationSec &&
      params.videoDurationSec > 0 &&
      cue.endSec > params.videoDurationSec + PREFLIGHT_QA_THRESHOLDS.subtitleOutOfRangeToleranceSec
    ) {
      outOfRangeCount += 1;
      if (!firstOutRange) firstOutRange = [cue.startSec, cue.endSec];
    }
    if (i > 0) {
      const prev = sortedRaw[i - 1];
      if (cue.startSec < prev.endSec - 0.05) {
        overlapCount += 1;
        if (!firstOverlapRange) firstOverlapRange = [cue.startSec, prev.endSec];
      }
      const gap = cue.startSec - prev.endSec;
      if (gap > maxGapSec) {
        maxGapSec = gap;
        longestGapRange = [prev.endSec, cue.startSec];
      }
    }
  }

  if (overlapCount > 0) {
    findings.push({
      id: `sub_overlap_${params.trackId}`,
      category: 'subtitle',
      severity: 'warning',
      title: tSvc(
        `${overlapCount} overlapping subtitle lines`,
        `${overlapCount} baris subtitle bertumpukan (overlap)`
      ),
      description: tSvc(
        `${asset} has overlapping timestamps between cues.`,
        `${asset} memiliki timestamp yang saling menimpa antar-cue.`
      ),
      affectedAsset: asset,
      timeRangeSec: firstOverlapRange,
      fixHint: tSvc(
        'Adjust the previous cue end time so it does not collide with the next line.',
        'Rapikan waktu akhir cue sebelumnya agar tidak bertabrakan dengan baris berikutnya.'
      ),
    });
  }

  if (outOfRangeCount > 0) {
    findings.push({
      id: `sub_range_${params.trackId}`,
      category: 'subtitle',
      severity: 'warning',
      title: tSvc(
        `${outOfRangeCount} cues exceed video duration`,
        `${outOfRangeCount} cue melebihi durasi video`
      ),
      description: tSvc(
        `Cue end time exceeds video duration (${Math.round(params.videoDurationSec || 0)} sec).`,
        `Waktu akhir cue melampaui durasi video (${Math.round(params.videoDurationSec || 0)} detik).`
      ),
      affectedAsset: asset,
      timeRangeSec: firstOutRange,
      fixHint: tSvc(
        'Adjust subtitle time offset to stay aligned with the video length.',
        'Sesuaikan offset waktu subtitle agar sinkron dengan panjang video.'
      ),
    });
  }

  if (fastCpsCount > 0) {
    findings.push({
      id: `sub_cps_${params.trackId}`,
      category: 'subtitle',
      severity: 'warning',
      title: tSvc(
        `${fastCpsCount} lines too fast to read (> ${PREFLIGHT_QA_THRESHOLDS.subtitleMaxCpsWarn} chars/sec)`,
        `${fastCpsCount} baris terlalu cepat dibaca (> ${PREFLIGHT_QA_THRESHOLDS.subtitleMaxCpsWarn} kar/dtk)`
      ),
      description: tSvc(
        `${asset} has long text within a short display window, risking poor readability.`,
        `${asset} memiliki teks panjang dalam durasi tampil singkat sehingga berisiko sulit terbaca.`
      ),
      affectedAsset: asset,
      timeRangeSec: firstFastRange,
      fixHint: tSvc(
        'Split long dialogue into two cues or extend display duration to at least 1.2s.',
        'Pecah dialog panjang menjadi dua cue atau perpanjang durasi tampil minimal 1.2 detik.'
      ),
    });
  }

  if (maxGapSec >= PREFLIGHT_QA_THRESHOLDS.subtitleLongGapSec && longestGapRange) {
    findings.push({
      id: `sub_gap_${params.trackId}`,
      category: 'subtitle',
      severity: 'informational',
      title: tSvc(
        `Long subtitle gap (${Math.round(maxGapSec)} sec)`,
        `Jeda subtitle panjang (${Math.round(maxGapSec)} detik)`
      ),
      description: tSvc(
        'A long gap without dialogue was detected. Ignore this note if it is an intentional music/silent scene.',
        'Terdapat jeda tanpa dialog terdeteksi. Jika bagian tersebut memang lagu/jeda hening disengaja, abaikan catatan ini.'
      ),
      affectedAsset: asset,
      timeRangeSec: longestGapRange,
      fixHint: tSvc(
        'Verify no dialogue was missed during this time range.',
        'Pastikan tidak ada dialog yang terlewat pada rentang waktu tersebut.'
      ),
    });
  }

  return findings;
}

export function analyzeAudioPcmBuffer(params: {
  samples: Float32Array;
  sampleRate: number;
  expectedVideoDurationSec?: number;
  assetLabel: string;
}): {
  findings: PreflightFinding[];
  rmsDbfs: number;
  peakDbfs: number;
  clippedRatio: number;
  silenceSegmentsCount: number;
  audioDurationSec: number;
  durationDeltaSec?: number;
} {
  const { samples, sampleRate, expectedVideoDurationSec, assetLabel } = params;
  const totalSamples = samples.length;
  const safeRate = Math.max(8000, sampleRate || 44100);
  const audioDurationSec = totalSamples / safeRate;

  if (totalSamples === 0) {
    return {
      findings: [
        {
          id: 'audio_empty_stream',
          category: 'audio',
          severity: 'warning',
          title: tSvc(
            'Audio track contains no readable PCM samples',
            'Track audio tidak mengandung sampel PCM terbaca'
          ),
          description: tSvc(
            `Decoded audio buffer for ${assetLabel} is empty.`,
            `Buffer audio untuk ${assetLabel} kosong setelah dekode.`
          ),
          affectedAsset: assetLabel,
          fixHint: tSvc(
            'Check the video/audio file again or re-export using a standard AAC/Opus codec.',
            'Periksa kembali berkas video/audio atau ekspor ulang dengan codec AAC/Opus standar.'
          ),
        },
      ],
      rmsDbfs: -96,
      peakDbfs: -96,
      clippedRatio: 0,
      silenceSegmentsCount: 1,
      audioDurationSec: 0,
    };
  }

  // Representative striding for CPU/battery safety if huge sample array
  const stride = totalSamples > 2_000_000 ? Math.floor(totalSamples / 500_000) : 1;
  let sumSq = 0;
  let count = 0;
  let peak = 0;
  let clippedCount = 0;

  // Track 0.5-sec windows to detect sustained silence
  const winSamples = Math.max(1, Math.floor(safeRate * 0.5));
  const minSilentWindows = Math.max(
    1,
    Math.ceil(PREFLIGHT_QA_THRESHOLDS.silenceMinDurationSec / 0.5)
  );
  const silenceLinThreshold = Math.pow(10, PREFLIGHT_QA_THRESHOLDS.silenceThresholdDbfs / 20);

  let currentWinSumSq = 0;
  let currentWinCount = 0;
  let consecutiveSilentWins = 0;
  let silentStartSec = 0;
  const silenceRanges: [number, number][] = [];

  for (let i = 0; i < totalSamples; i += stride) {
    const v = samples[i];
    const abs = v < 0 ? -v : v;
    if (abs > peak) peak = abs;
    if (abs >= PREFLIGHT_QA_THRESHOLDS.clippingSampleThreshold) clippedCount += 1;
    sumSq += v * v;
    count += 1;

    currentWinSumSq += v * v;
    currentWinCount += 1;
    if (currentWinCount * stride >= winSamples) {
      const winRms = Math.sqrt(currentWinSumSq / currentWinCount);
      const secNow = i / safeRate;
      if (winRms <= silenceLinThreshold) {
        if (consecutiveSilentWins === 0) silentStartSec = Math.max(0, secNow - 0.5);
        consecutiveSilentWins += 1;
      } else {
        if (consecutiveSilentWins >= minSilentWindows) {
          silenceRanges.push([silentStartSec, secNow]);
        }
        consecutiveSilentWins = 0;
      }
      currentWinSumSq = 0;
      currentWinCount = 0;
    }
  }
  if (consecutiveSilentWins >= minSilentWindows) {
    silenceRanges.push([silentStartSec, audioDurationSec]);
  }

  const rms = Math.sqrt(sumSq / Math.max(1, count));
  const rmsDbfs = rms > 1e-6 ? 20 * Math.log10(rms) : -96;
  const peakDbfs = peak > 1e-6 ? 20 * Math.log10(peak) : -96;
  const clippedRatio = clippedCount / Math.max(1, count);
  const findings: PreflightFinding[] = [];

  if (rmsDbfs >= PREFLIGHT_QA_THRESHOLDS.loudnessTooLoudDbfs) {
    findings.push({
      id: 'audio_too_loud',
      category: 'audio',
      severity: 'warning',
      title: tSvc(
        `Estimated audio is too loud (${rmsDbfs.toFixed(1)} dBFS)`,
        `Estimasi audio terlalu keras (${rmsDbfs.toFixed(1)} dBFS)`
      ),
      description: tSvc(
        `Estimated RMS is near the ceiling (>= ${PREFLIGHT_QA_THRESHOLDS.loudnessTooLoudDbfs} dBFS). Note: this is a Web Audio RMS estimate, not full broadcast LUFS.`,
        `Estimasi RMS mendekati batas atas (>= ${PREFLIGHT_QA_THRESHOLDS.loudnessTooLoudDbfs} dBFS). Catatan: pengukuran ini estimasi berbasis Web Audio RMS, bukan LUFS broadcast penuh.`
      ),
      affectedAsset: assetLabel,
      fixHint: tSvc(
        'Lower master gain by about 3–6 dB for comfortable headphone listening.',
        'Turunkan gain master sekitar 3–6 dB agar nyaman didengar di headphone.'
      ),
    });
  } else if (rmsDbfs <= PREFLIGHT_QA_THRESHOLDS.loudnessTooQuietDbfs) {
    findings.push({
      id: 'audio_too_quiet',
      category: 'audio',
      severity: 'warning',
      title: tSvc(
        `Estimated audio is too quiet (${rmsDbfs.toFixed(1)} dBFS)`,
        `Estimasi audio terlalu pelan (${rmsDbfs.toFixed(1)} dBFS)`
      ),
      description: tSvc(
        `Estimated average level is below ${PREFLIGHT_QA_THRESHOLDS.loudnessTooQuietDbfs} dBFS. Note: applies only to tracks decoded in browser.`,
        `Estimasi level rata-rata di bawah ${PREFLIGHT_QA_THRESHOLDS.loudnessTooQuietDbfs} dBFS. Catatan: hanya berlaku pada track terdekode di browser.`
      ),
      affectedAsset: assetLabel,
      fixHint: tSvc(
        'Boost vocal/master volume toward -14 to -16 dBFS before publishing.',
        'Naikkan volume vokal/master mendekati -14 s.d. -16 dBFS sebelum terbit.'
      ),
    });
  }

  if (clippedRatio >= PREFLIGHT_QA_THRESHOLDS.clippingRatioWarn) {
    findings.push({
      id: 'audio_clipping',
      category: 'audio',
      severity: 'warning',
      title: tSvc(
        `Potential clipping distortion detected (${(clippedRatio * 100).toFixed(2)}% samples)`,
        `Terdeteksi potensi distorsi clipping (${(clippedRatio * 100).toFixed(2)}% sampel)`
      ),
      description: tSvc(
        `Some samples peaked >= ${PREFLIGHT_QA_THRESHOLDS.clippingSampleThreshold} (Peak ${peakDbfs.toFixed(1)} dBFS).`,
        `Sebagian sampel mencapai puncak >= ${PREFLIGHT_QA_THRESHOLDS.clippingSampleThreshold} (Peak ${peakDbfs.toFixed(1)} dBFS).`
      ),
      affectedAsset: assetLabel,
      fixHint: tSvc(
        'Enable a -1.0 dBTP limiter during audio export.',
        'Aktifkan limiter -1.0 dBTP pada proses ekspor audio.'
      ),
    });
  }

  if (silenceRanges.length > 0) {
    findings.push({
      id: 'audio_silence_segments',
      category: 'audio',
      severity: 'warning',
      title: tSvc(
        `${silenceRanges.length} extended silence segments (>= ${PREFLIGHT_QA_THRESHOLDS.silenceMinDurationSec} sec)`,
        `${silenceRanges.length} segmen hening berkepanjangan (>= ${PREFLIGHT_QA_THRESHOLDS.silenceMinDurationSec} dtk)`
      ),
      description: tSvc(
        `Estimated level dropped below ${PREFLIGHT_QA_THRESHOLDS.silenceThresholdDbfs} dBFS. Dramatic pauses/openings can trigger false positives.`,
        `Estimasi level turun di bawah ${PREFLIGHT_QA_THRESHOLDS.silenceThresholdDbfs} dBFS. Jeda hening dramatis/opening dapat memicu false positive.`
      ),
      affectedAsset: assetLabel,
      timeRangeSec: silenceRanges[0],
      fixHint: tSvc(
        'Check this time range to confirm the audio track did not drop out.',
        'Periksa rentang waktu tersebut untuk memastikan bukan track audio terputus.'
      ),
    });
  }

  let durationDeltaSec: number | undefined;
  if (expectedVideoDurationSec && expectedVideoDurationSec > 0 && audioDurationSec > 0) {
    durationDeltaSec = Math.abs(audioDurationSec - expectedVideoDurationSec);
    if (durationDeltaSec > PREFLIGHT_QA_THRESHOLDS.durationDeltaWarnSec) {
      findings.push({
        id: 'audio_video_duration_mismatch',
        category: 'audio',
        severity: 'warning',
        title: tSvc(
          `Audio & video duration mismatch (${durationDeltaSec.toFixed(1)} sec)`,
          `Selisih durasi audio & video (${durationDeltaSec.toFixed(1)} detik)`
        ),
        description: tSvc(
          `Audio duration (${audioDurationSec.toFixed(1)}s) differs from video duration (${expectedVideoDurationSec.toFixed(1)}s). Variable frame rate (VFR) or container metadata can affect this delta.`,
          `Durasi audio (${audioDurationSec.toFixed(1)} dtk) berbeda dengan durasi video (${expectedVideoDurationSec.toFixed(1)} dtk). Variable frame rate (VFR) atau metadata container bisa memengaruhi selisih ini.`
        ),
        affectedAsset: assetLabel,
        fixHint: tSvc(
          'Verify lip/audio sync near the end of the video or export with CFR.',
          'Pastikan sinkronisasi bibir/audio aman di bagian akhir video atau gunakan CFR.'
        ),
      });
    }
  }

  return {
    findings,
    rmsDbfs: Number(rmsDbfs.toFixed(1)),
    peakDbfs: Number(peakDbfs.toFixed(1)),
    clippedRatio: Number(clippedRatio.toFixed(4)),
    silenceSegmentsCount: silenceRanges.length,
    audioDurationSec: Number(audioDurationSec.toFixed(2)),
    durationDeltaSec: durationDeltaSec !== undefined ? Number(durationDeltaSec.toFixed(2)) : undefined,
  };
}

export function analyzeLumaSamples(params: {
  samples: { timeSec: number; meanLuma: number }[];
  assetLabel: string;
}): { findings: PreflightFinding[]; blackFrameRatio: number } {
  const { samples, assetLabel } = params;
  if (!samples || samples.length === 0) {
    return { findings: [], blackFrameRatio: 0 };
  }
  const darkFrames = samples.filter(
    (s) => s.meanLuma <= PREFLIGHT_QA_THRESHOLDS.blackFrameLumaThreshold
  );
  const blackFrameRatio = darkFrames.length / samples.length;
  const findings: PreflightFinding[] = [];

  if (blackFrameRatio >= PREFLIGHT_QA_THRESHOLDS.blackFrameRatioWarn) {
    const firstDark = darkFrames[0];
    const lastDark = darkFrames[darkFrames.length - 1];
    findings.push({
      id: 'video_dark_frames',
      category: 'video',
      severity: 'warning',
      title: tSvc(
        `Many dark frames detected (${Math.round(blackFrameRatio * 100)}% of ${samples.length} samples)`,
        `Banyak frame gelap terdeteksi (${Math.round(blackFrameRatio * 100)}% dari ${samples.length} sampel)`
      ),
      description: tSvc(
        `Estimated BT.709 luminance <= ${PREFLIGHT_QA_THRESHOLDS.blackFrameLumaThreshold} at sample points. This check is sample-based and may trigger on intentional fade-ins/outs or night scenes.`,
        `Estimasi luminance BT.709 <= ${PREFLIGHT_QA_THRESHOLDS.blackFrameLumaThreshold} pada titik sampling. Peringatan ini berbasis sampling dan dapat memicu false positive untuk fade-in/out atau adegan malam yang disengaja.`
      ),
      affectedAsset: assetLabel,
      timeRangeSec: firstDark && lastDark ? [firstDark.timeSec, lastDark.timeSec] : undefined,
      fixHint: tSvc(
        'Review the video preview if no dark scenes were intended.',
        'Tinjau pratinjau video jika tidak ada adegan gelap yang disengaja.'
      ),
    });
  }

  return { findings, blackFrameRatio: Number(blackFrameRatio.toFixed(2)) };
}

export async function analyzeThumbnailQa(params: {
  thumbnailUrl?: string;
  customThumbBlob?: Blob | null;
  isShort: boolean;
  signal?: AbortSignal;
}): Promise<{
  findings: PreflightFinding[];
  status: PreflightCapabilityStatus;
}> {
  const { thumbnailUrl, customThumbBlob, isShort, signal } = params;
  const findings: PreflightFinding[] = [];

  if (!customThumbBlob && !thumbnailUrl) {
    findings.push({
      id: 'thumb_missing',
      category: 'thumbnail',
      severity: 'warning',
      title: tSvc('No thumbnail selected', 'Thumbnail belum dipilih'),
      description: tSvc(
        'The video will use a default frame or placeholder if published without a custom thumbnail.',
        'Video akan memakai frame default atau placeholder bila diterbitkan tanpa thumbnail khusus.'
      ),
      affectedAsset: tSvc('Primary thumbnail', 'Thumbnail utama'),
      fixHint: tSvc(
        'Pick a thumbnail frame from the video or upload a custom 1280x720 image.',
        'Pilih kandidat thumbnail dari video atau unggah gambar kustom 1280x720.'
      ),
    });
    return { findings, status: 'confirmed' };
  }

  if (typeof Image === 'undefined' || typeof document === 'undefined') {
    return { findings, status: 'unsupported' };
  }

  let objectUrlToRevoke: string | null = null;
  let loadSrc = thumbnailUrl || '';
  try {
    if (customThumbBlob) {
      objectUrlToRevoke = URL.createObjectURL(customThumbBlob);
      loadSrc = objectUrlToRevoke;
    } else if (loadSrc.startsWith('idb://') || loadSrc.startsWith('storage://')) {
      loadSrc = await storageService.resolveDownloadUrl(loadSrc);
    }
    throwIfAborted(signal);
    if (!loadSrc) {
      return { findings, status: 'unsupported' };
    }

    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      if (!loadSrc.startsWith('blob:') && !loadSrc.startsWith('data:')) {
        el.crossOrigin = 'anonymous';
      }
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('THUMB_LOAD_ERROR'));
      el.src = loadSrc;
    });
    throwIfAborted(signal);

    const w = img.naturalWidth || img.width;
    const h = img.naturalHeight || img.height;

    if (w > 0 && h > 0) {
      const targetAspect = isShort ? 9 / 16 : 16 / 9;
      const actualAspect = w / h;
      if (Math.abs(actualAspect - targetAspect) > PREFLIGHT_QA_THRESHOLDS.thumbnailAspectTolerance) {
        findings.push({
          id: 'thumb_aspect_mismatch',
          category: 'thumbnail',
          severity: 'warning',
          title: tSvc(
            `Non-standard thumbnail aspect ratio (${w}x${h})`,
            `Rasio aspek thumbnail tidak standar (${w}x${h})`
          ),
          description: tSvc(
            `${isShort ? 'Shorts (9:16)' : 'Regular (16:9)'} videos are recommended to use an aspect ratio near ${targetAspect.toFixed(2)}, detected ${actualAspect.toFixed(2)}.`,
            `Video ${isShort ? 'Shorts (9:16)' : 'reguler (16:9)'} disarankan memakai rasio mendekati ${targetAspect.toFixed(2)}, terdeteksi ${actualAspect.toFixed(2)}.`
          ),
          affectedAsset: tSvc('Primary thumbnail', 'Thumbnail utama'),
          fixHint: tSvc(
            `Use ${isShort ? '720x1280' : '1280x720'} dimensions so it does not get cropped in the feed.`,
            `Gunakan ukuran ${isShort ? '720x1280' : '1280x720'} agar tidak terpotong di feed.`
          ),
        });
      }

      const minReqW = isShort ? PREFLIGHT_QA_THRESHOLDS.thumbnailMinHeight : PREFLIGHT_QA_THRESHOLDS.thumbnailMinWidth;
      const minReqH = isShort ? PREFLIGHT_QA_THRESHOLDS.thumbnailMinWidth : PREFLIGHT_QA_THRESHOLDS.thumbnailMinHeight;
      if (w < minReqW || h < minReqH) {
        findings.push({
          id: 'thumb_low_resolution',
          category: 'thumbnail',
          severity: 'warning',
          title: tSvc(
            `Low thumbnail resolution (${w}x${h} px)`,
            `Resolusi thumbnail rendah (${w}x${h} px)`
          ),
          description: tSvc(
            `At least ${minReqW}x${minReqH} px is recommended so the thumbnail stays sharp on large screens.`,
            `Disarankan minimal ${minReqW}x${minReqH} px agar thumbnail tetap tajam di layar besar.`
          ),
          affectedAsset: tSvc('Primary thumbnail', 'Thumbnail utama'),
          fixHint: tSvc(
            'Re-upload an HD image (>= 1280x720 for regular videos).',
            'Unggah ulang gambar dengan resolusi HD (>= 1280x720 untuk video reguler).'
          ),
        });
      }
    }

    // Luminance std-dev contrast heuristic (not human-grade visual assessment)
    try {
      const canvas = document.createElement('canvas');
      canvas.width = 64;
      canvas.height = 36;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(img, 0, 0, 64, 36);
        const pixels = ctx.getImageData(0, 0, 64, 36).data;
        const lumas: number[] = [];
        let sum = 0;
        for (let p = 0; p < pixels.length; p += 4) {
          const y = 0.2126 * pixels[p] + 0.7152 * pixels[p + 1] + 0.0722 * pixels[p + 2];
          lumas.push(y);
          sum += y;
        }
        const mean = sum / Math.max(1, lumas.length);
        let varSum = 0;
        for (const y of lumas) {
          const d = y - mean;
          varSum += d * d;
        }
        const stdDev = Math.sqrt(varSum / Math.max(1, lumas.length));
        if (stdDev < PREFLIGHT_QA_THRESHOLDS.thumbnailMinContrastStdDev) {
          findings.push({
            id: 'thumb_low_contrast_heuristic',
            category: 'thumbnail',
            severity: 'informational',
            title: tSvc(
              `Thumbnail visual contrast appears flat (std-dev heuristic ${stdDev.toFixed(1)})`,
              `Kontras visual thumbnail tampak datar (heuristik std-dev ${stdDev.toFixed(1)})`
            ),
            description: tSvc(
              'Luminance spread heuristic indicates relatively narrow color contrast. This is a simple math estimate, not a human readability review.',
              'Heuristik sebaran luminansi menunjukkan kontras warna relatif sempit. Ini perkiraan matematis sederhana, bukan penilaian keterbacaan visual manusia.'
            ),
            affectedAsset: tSvc('Primary thumbnail', 'Thumbnail utama'),
            fixHint: tSvc(
              'Add color accents or crisp outlined text if needed.',
              'Tambahkan aksen warna atau teks bertepi tegas bila diperlukan.'
            ),
          });
        }
        return { findings, status: 'estimated' };
      }
    } catch {
      // Cross-origin canvas taint fallback — dimensions still checked
      return { findings, status: 'confirmed' };
    }

    return { findings, status: 'confirmed' };
  } catch (err: any) {
    if (err?.name === 'AbortError') throw err;
    return { findings, status: 'unsupported' };
  } finally {
    if (objectUrlToRevoke) URL.revokeObjectURL(objectUrlToRevoke);
  }
}

async function resolveVideoBlobForDecode(videoUrl?: string): Promise<Blob | null> {
  if (!videoUrl) return null;
  try {
    if (videoUrl.startsWith('idb://') || videoUrl.startsWith('storage://')) {
      return await storageService.getBlob(videoUrl);
    }
    if (typeof fetch !== 'undefined' && (videoUrl.startsWith('blob:') || videoUrl.startsWith('./') || videoUrl.startsWith('/'))) {
      const resp = await fetch(videoUrl);
      if (!resp.ok) return null;
      const lenHeader = Number(resp.headers.get('content-length') || 0);
      if (lenHeader > PREFLIGHT_QA_THRESHOLDS.maxAudioDecodeBytes) return null;
      return await resp.blob();
    }
  } catch {
    return null;
  }
  return null;
}

async function sampleVideoFramesBrowser(params: {
  videoUrl?: string;
  durationHintSec: number;
  signal?: AbortSignal;
}): Promise<{
  status: PreflightCapabilityStatus;
  confirmedDurationSec?: number;
  confirmedWidth?: number;
  confirmedHeight?: number;
  findings: PreflightFinding[];
  blackFrameRatio?: number;
}> {
  const { videoUrl, durationHintSec, signal } = params;
  if (!videoUrl || typeof document === 'undefined') {
    return { status: 'unsupported', findings: [] };
  }

  let resolvedUrl = videoUrl;
  if (videoUrl.startsWith('idb://') || videoUrl.startsWith('storage://')) {
    resolvedUrl = await storageService.resolveDownloadUrl(videoUrl);
  }
  throwIfAborted(signal);
  if (!resolvedUrl) {
    return { status: 'unsupported', findings: [] };
  }

  const videoEl = document.createElement('video');
  videoEl.muted = true;
  videoEl.playsInline = true;
  videoEl.preload = 'metadata';
  if (!resolvedUrl.startsWith('blob:') && !resolvedUrl.startsWith('data:')) {
    videoEl.crossOrigin = 'anonymous';
  }

  try {
    await new Promise<void>((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error('VIDEO_META_TIMEOUT')), 7000);
      const onAbort = () => {
        clearTimeout(timer);
        const err = new Error('PREFLIGHT_CANCELLED');
        err.name = 'AbortError';
        reject(err);
      };
      signal?.addEventListener('abort', onAbort, { once: true });

      videoEl.onloadedmetadata = () => {
        clearTimeout(timer);
        signal?.removeEventListener('abort', onAbort);
        resolve();
      };
      videoEl.onerror = () => {
        clearTimeout(timer);
        signal?.removeEventListener('abort', onAbort);
        reject(new Error('VIDEO_META_ERROR'));
      };
      videoEl.src = resolvedUrl;
    });

    const dur = Number.isFinite(videoEl.duration) && videoEl.duration > 0 ? videoEl.duration : durationHintSec;
    const width = videoEl.videoWidth || 0;
    const height = videoEl.videoHeight || 0;
    const findings: PreflightFinding[] = [];

    if (!Number.isFinite(dur) || dur <= 0) {
      findings.push({
        id: 'video_zero_duration',
        category: 'video',
        severity: 'critical',
        title: tSvc(
          'Video stream duration is 0 seconds or corrupted',
          'Durasi stream video 0 detik atau rusak'
        ),
        description: tSvc(
          'The browser could not detect a valid duration from the video file to be published.',
          'Browser gagal mendeteksi durasi valid dari berkas video yang akan diterbitkan.'
        ),
        affectedAsset: tSvc('Primary video stream', 'Stream video utama'),
        fixHint: tSvc(
          'Re-upload a valid MP4/WebM file before publishing.',
          'Unggah ulang berkas MP4/WebM yang valid sebelum memublikasikan.'
        ),
      });
      return {
        status: 'confirmed',
        confirmedDurationSec: 0,
        confirmedWidth: width,
        confirmedHeight: height,
        findings,
      };
    }

    const canvas = document.createElement('canvas');
    canvas.width = 96;
    canvas.height = 54;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return {
        status: 'unsupported',
        confirmedDurationSec: dur,
        confirmedWidth: width,
        confirmedHeight: height,
        findings,
      };
    }

    const count = Math.min(PREFLIGHT_QA_THRESHOLDS.maxSampledVideoFrames, Math.max(3, Math.floor(dur / 3)));
    const lumaSamples: { timeSec: number; meanLuma: number }[] = [];

    for (let idx = 0; idx < count; idx += 1) {
      throwIfAborted(signal);
      const targetSec = Math.min(Math.max(0.1, dur - 0.1), ((idx + 0.5) / count) * dur);
      try {
        await new Promise<void>((resolve, reject) => {
          const seekTimer = setTimeout(() => reject(new Error('SEEK_TIMEOUT')), 2500);
          videoEl.onseeked = () => {
            clearTimeout(seekTimer);
            resolve();
          };
          videoEl.currentTime = targetSec;
        });
        ctx.drawImage(videoEl, 0, 0, 96, 54);
        const data = ctx.getImageData(0, 0, 96, 54).data;
        let sum = 0;
        let pxCount = 0;
        for (let p = 0; p < data.length; p += 16) {
          sum += 0.2126 * data[p] + 0.7152 * data[p + 1] + 0.0722 * data[p + 2];
          pxCount += 1;
        }
        lumaSamples.push({
          timeSec: Number(targetSec.toFixed(1)),
          meanLuma: sum / Math.max(1, pxCount),
        });
      } catch {
        // Cross-origin taint or seek timeout stops frame sampling gracefully
        break;
      }
      await yieldMainThread();
    }

    if (lumaSamples.length === 0) {
      return {
        status: 'unsupported',
        confirmedDurationSec: dur,
        confirmedWidth: width,
        confirmedHeight: height,
        findings,
      };
    }

    const lumaRes = analyzeLumaSamples({
      samples: lumaSamples,
      assetLabel: tSvc('Primary video stream', 'Stream video utama'),
    });
    return {
      status: 'estimated',
      confirmedDurationSec: dur,
      confirmedWidth: width,
      confirmedHeight: height,
      findings: [...findings, ...lumaRes.findings],
      blackFrameRatio: lumaRes.blackFrameRatio,
    };
  } catch (err: any) {
    if (err?.name === 'AbortError') throw err;
    return { status: 'unsupported', findings: [] };
  } finally {
    try {
      videoEl.removeAttribute('src');
      videoEl.load();
    } catch {}
  }
}

export async function getPreflightReport(videoId: string): Promise<PreflightReportDoc | null> {
  return dataService.getDocument<PreflightReportDoc>('preflight_reports', videoId);
}

export async function acknowledgePreflightWarnings(
  videoId: string,
  expectedFingerprint: string
): Promise<PreflightReportDoc | null> {
  const existing = await getPreflightReport(videoId);
  if (!existing || existing.fingerprint !== expectedFingerprint) return existing;
  const hasCritical = existing.findings.some((f) => f.severity === 'critical');
  if (hasCritical) return existing;
  const updated: PreflightReportDoc = {
    ...existing,
    acknowledgedWarnings: true,
  };
  await dataService.setDocument('preflight_reports', videoId, updated);
  return updated;
}

export function evaluatePublishGate(
  report: PreflightReportDoc | null | undefined,
  currentFingerprint: string,
  targetVisibility: VideoDoc['visibility']
): PublishGateResult {
  const findings = report?.findings || [];
  const criticalCount = findings.filter((f) => f.severity === 'critical').length;
  const warningCount = findings.filter((f) => f.severity === 'warning').length;
  const informationalCount = findings.filter((f) => f.severity === 'informational').length;

  // Simpan draf pribadi tidak pernah diblokir
  if (targetVisibility === 'private') {
    return {
      allowed: true,
      reason: tSvc(
        'Private drafts can always be saved at any time.',
        'Draf pribadi selalu diizinkan disimpan kapan saja.'
      ),
      requiresQaRun: false,
      isStale: Boolean(report && report.fingerprint !== currentFingerprint),
      needsWarningAck: false,
      criticalCount,
      warningCount,
      informationalCount,
    };
  }

  if (!report || report.status === 'cancelled') {
    return {
      allowed: false,
      reason: tSvc(
        'Run Pre-Flight QA before publishing a video as Public, Unlisted, or Scheduled.',
        'Jalankan Pre-Flight QA sebelum memublikasikan video sebagai Publik, Tidak Publik, atau Terjadwal.'
      ),
      requiresQaRun: true,
      isStale: false,
      needsWarningAck: false,
      criticalCount: 0,
      warningCount: 0,
      informationalCount: 0,
    };
  }

  if (report.fingerprint !== currentFingerprint) {
    return {
      allowed: false,
      reason: tSvc(
        'Metadata, thumbnail, or tracks changed since the last Pre-Flight QA. Run QA again first.',
        'Metadata, thumbnail, atau track berubah sejak Pre-Flight QA terakhir. Jalankan ulang QA terlebih dahulu.'
      ),
      requiresQaRun: true,
      isStale: true,
      needsWarningAck: false,
      criticalCount,
      warningCount,
      informationalCount,
    };
  }

  if (criticalCount > 0) {
    return {
      allowed: false,
      reason: tSvc(
        `Publishing blocked due to ${criticalCount} critical issues that must be fixed.`,
        `Publikasi diblokir karena terdapat ${criticalCount} masalah kritis yang wajib diperbaiki.`
      ),
      requiresQaRun: false,
      isStale: false,
      needsWarningAck: false,
      criticalCount,
      warningCount,
      informationalCount,
    };
  }

  if (warningCount > 0 && !report.acknowledgedWarnings) {
    return {
      allowed: false,
      reason: tSvc(
        `${warningCount} non-critical warnings found. Check the proceed confirmation in the Pre-Flight QA panel to publish.`,
        `Ditemukan ${warningCount} peringatan non-kritis. Centang konfirmasi lanjutkan di panel Pre-Flight QA untuk menerbitkan.`
      ),
      requiresQaRun: false,
      isStale: false,
      needsWarningAck: true,
      criticalCount,
      warningCount,
      informationalCount,
    };
  }

  return {
    allowed: true,
    reason: tSvc('Passed Pre-Flight QA.', 'Lolos Pre-Flight QA.'),
    requiresQaRun: false,
    isStale: false,
    needsWarningAck: false,
    criticalCount,
    warningCount,
    informationalCount,
  };
}

export async function runPreflightQa(input: PreflightRunInput): Promise<PreflightReportDoc> {
  const {
    video,
    titleOverride,
    thumbnailUrlOverride,
    customThumbBlob,
    tracks,
    isShortOverride,
    onProgress,
    signal,
  } = input;

  const user = authService.getCurrentUser();
  const effectiveTitle = (titleOverride !== undefined ? titleOverride : video.title).trim();
  const effectiveThumb = thumbnailUrlOverride !== undefined ? thumbnailUrlOverride : video.thumbnailUrl;
  const isShort = isShortOverride !== undefined ? isShortOverride : video.type === 'short';
  const fingerprint = computePreflightFingerprint({
    videoId: video.id,
    videoUrl: video.videoUrl,
    title: effectiveTitle,
    thumbnailUrl: effectiveThumb,
    customThumbBlob,
    tracks,
    isShort,
  });

  const findings: PreflightFinding[] = [];
  const metrics: PreflightMetricSummary = {
    audioLoudnessStatus: 'unsupported',
    videoBlackFrameStatus: 'unsupported',
    durationDeltaStatus: 'unsupported',
    subtitleChecksStatus: tracks.some((t) => t.type === 'subtitle') ? 'confirmed' : 'informational' as any,
    thumbnailChecksStatus: 'unsupported',
  };
  if (!tracks.some((t) => t.type === 'subtitle')) {
    metrics.subtitleChecksStatus = 'confirmed';
  }

  try {
    // 1. Metadata & Technical Stream Flags
    onProgress?.({
      step: 'metadata',
      label: tSvc(
        'Checking metadata & stream specifications...',
        'Memeriksa metadata & spesifikasi stream...'
      ),
      percent: 15,
    });
    throwIfAborted(signal);

    if (!effectiveTitle) {
      findings.push({
        id: 'meta_empty_title',
        category: 'metadata',
        severity: 'critical',
        title: tSvc('Video title is empty', 'Judul video kosong'),
        description: tSvc(
          'A title is required before the video can be published.',
          'Judul wajib diisi sebelum video dapat dipublikasikan.'
        ),
        affectedAsset: tSvc('Title metadata', 'Metadata judul'),
        fixHint: tSvc(
          'Enter a descriptive video title (1–100 characters).',
          'Isi judul video yang deskriptif (1–100 karakter).'
        ),
      });
    } else if (effectiveTitle.length > 100) {
      findings.push({
        id: 'meta_title_too_long',
        category: 'metadata',
        severity: 'critical',
        title: tSvc('Title exceeds 100 characters', 'Judul melebihi 100 karakter'),
        description: tSvc(
          `Current title has ${effectiveTitle.length} characters.`,
          `Judul saat ini memiliki ${effectiveTitle.length} karakter.`
        ),
        affectedAsset: tSvc('Title metadata', 'Metadata judul'),
        fixHint: tSvc(
          'Shorten the title to a maximum of 100 characters.',
          'Ringkas judul menjadi maksimal 100 karakter.'
        ),
      });
    }

    if (!video.videoUrl) {
      findings.push({
        id: 'meta_missing_video_url',
        category: 'video',
        severity: 'critical',
        title: tSvc('Primary video file is unavailable', 'Berkas video utama tidak tersedia'),
        description: tSvc(
          'The primary media URL reference is empty or has not finished uploading.',
          'Referensi URL media utama kosong atau belum selesai diunggah.'
        ),
        affectedAsset: tSvc('Primary video stream', 'Stream video utama'),
        fixHint: tSvc(
          'Finish uploading the video file before publishing.',
          'Selesaikan unggahan berkas video sebelum memublikasikan.'
        ),
      });
    }

    const resW = video.resolutionWidth || 0;
    const resH = video.resolutionHeight || 0;
    const fps = video.fps || 0;
    const codec =
      video.codec ||
      tSvc(
        'Unknown (limited container metadata in browser)',
        'Tidak diketahui (metadata container terbatas di browser)'
      );
    const minSide = Math.min(resW, resH);

    if (resW > 0 && resH > 0 && minSide < 480) {
      findings.push({
        id: 'video_low_resolution',
        category: 'video',
        severity: 'warning',
        title: tSvc(
          `Low video resolution (${resW}x${resH})`,
          `Resolusi video rendah (${resW}x${resH})`
        ),
        description: tSvc(
          'Short-edge resolution below 480p may look blurry on desktop/TV screens.',
          'Resolusi sisi pendek di bawah 480p dapat tampak buram di layar desktop/TV.'
        ),
        affectedAsset: tSvc('Primary video stream', 'Stream video utama'),
        fixHint: tSvc(
          'Export at least 720p or 1080p if the source video is still available.',
          'Ekspor minimal 720p atau 1080p jika sumber video masih tersedia.'
        ),
      });
    }

    findings.push({
      id: 'meta_technical_summary',
      category: 'video',
      severity: 'informational',
      title: tSvc(
        'Stream technical summary & browser detection limits',
        'Ringkasan teknis stream & keterbatasan deteksi browser'
      ),
      description: tSvc(
        `Resolution: ${resW > 0 ? `${resW}x${resH} (confirmed)` : 'unread (unsupported)'} • FPS: ${fps > 0 ? `${fps} fps (estimated)` : 'not exposed by browser API (unsupported)'} • Codec/HDR: ${codec} (HDR10/Dolby Vision flags cannot be reliably confirmed via standard browser APIs).`,
        `Resolusi: ${resW > 0 ? `${resW}x${resH} (confirmed)` : 'belum terbaca (unsupported)'} • FPS: ${fps > 0 ? `${fps} fps (estimated)` : 'tidak terpapar API browser (unsupported)'} • Codec/HDR: ${codec} (flag HDR10/Dolby Vision tidak dapat dikonfirmasi secara akurat via API browser standar).`
      ),
      affectedAsset: tSvc('Primary video stream', 'Stream video utama'),
      fixHint: tSvc(
        'Use H.264/MP4 SDR codec for the widest cross-device compatibility.',
        'Gunakan codec H.264/MP4 SDR untuk kompatibilitas terluas antar-perangkat.'
      ),
    });

    await yieldMainThread();

    // 2. Thumbnail Heuristics
    onProgress?.({
      step: 'thumbnail',
      label: tSvc(
        'Analyzing thumbnail resolution, aspect ratio & contrast...',
        'Menganalisis resolusi, rasio & kontras thumbnail...'
      ),
      percent: 35,
    });
    throwIfAborted(signal);
    const thumbRes = await analyzeThumbnailQa({
      thumbnailUrl: effectiveThumb,
      customThumbBlob,
      isShort,
      signal,
    });
    findings.push(...thumbRes.findings);
    metrics.thumbnailChecksStatus = thumbRes.status;

    await yieldMainThread();

    // 3. Subtitle Tracks QA
    onProgress?.({
      step: 'subtitles',
      label: tSvc(
        'Validating subtitle overlap, CPS & timestamps...',
        'Memvalidasi overlap, CPS & timestamp subtitle...'
      ),
      percent: 55,
    });
    throwIfAborted(signal);
    const subtitleTracks = tracks.filter((t) => t.type === 'subtitle');
    for (const sub of subtitleTracks) {
      throwIfAborted(signal);
      let rawText = sub.rawText || '';
      if (!rawText && sub.srcUrl) {
        try {
          if (sub.srcUrl.startsWith('idb://') || sub.srcUrl.startsWith('storage://')) {
            const b = await storageService.getBlob(sub.srcUrl);
            if (b) rawText = await b.text();
          } else if (sub.srcUrl.startsWith('blob:') || sub.srcUrl.startsWith('./') || sub.srcUrl.startsWith('/')) {
            const r = await fetch(sub.srcUrl);
            if (r.ok) rawText = await r.text();
          }
        } catch {}
      }
      const subFindings = analyzeSubtitleTrackQa({
        trackId: sub.id,
        label: sub.label,
        language: sub.language,
        rawContent: rawText,
        videoDurationSec: video.duration,
      });
      findings.push(...subFindings);
    }

    await yieldMainThread();

    // 4. Video Sampling & Metadata Confirmation
    onProgress?.({
      step: 'video',
      label: tSvc(
        'Sampling video frames (black frames & duration)...',
        'Mengambil sampel frame video (black frames & durasi)...'
      ),
      percent: 75,
    });
    throwIfAborted(signal);
    const videoSampleRes = await sampleVideoFramesBrowser({
      videoUrl: video.videoUrl,
      durationHintSec: video.duration || 0,
      signal,
    });
    findings.push(...videoSampleRes.findings);
    metrics.videoBlackFrameStatus = videoSampleRes.status;
    metrics.blackFrameRatio = videoSampleRes.blackFrameRatio;
    const confirmedVideoDur = videoSampleRes.confirmedDurationSec || video.duration || 0;
    metrics.videoDurationSec = confirmedVideoDur > 0 ? Number(confirmedVideoDur.toFixed(2)) : undefined;

    await yieldMainThread();

    // 5. Offline Web Audio Analysis (Bounded)
    onProgress?.({
      step: 'audio',
      label: tSvc(
        'Analyzing estimated audio loudness & clipping...',
        'Menganalisis estimasi loudness & clipping audio...'
      ),
      percent: 90,
    });
    throwIfAborted(signal);
    const hasAudioCtx =
      typeof window !== 'undefined' &&
      Boolean(window.AudioContext || (window as any).webkitAudioContext);
    if (hasAudioCtx && video.videoUrl) {
      const mediaBlob = await resolveVideoBlobForDecode(video.videoUrl);
      throwIfAborted(signal);
      if (mediaBlob && mediaBlob.size > 0 && mediaBlob.size <= PREFLIGHT_QA_THRESHOLDS.maxAudioDecodeBytes) {
        let ctx: AudioContext | null = null;
        try {
          const arrayBuf = await mediaBlob.arrayBuffer();
          throwIfAborted(signal);
          ctx = acquireSharedAudioContext('preflight-qa');
          if (!ctx) {
            throw new Error('AudioContext unavailable');
          }
          const decoded = await ctx.decodeAudioData(arrayBuf.slice(0));
          throwIfAborted(signal);
          const channelData = decoded.getChannelData(0);
          const audioRes = analyzeAudioPcmBuffer({
            samples: channelData,
            sampleRate: decoded.sampleRate,
            expectedVideoDurationSec: confirmedVideoDur,
            assetLabel: tSvc('Primary video audio', 'Audio utama video'),
          });
          findings.push(...audioRes.findings);
          metrics.audioLoudnessStatus = 'estimated';
          metrics.estimatedRmsDbfs = audioRes.rmsDbfs;
          metrics.peakDbfs = audioRes.peakDbfs;
          metrics.clippedSampleRatio = audioRes.clippedRatio;
          metrics.silenceSegmentsCount = audioRes.silenceSegmentsCount;
          metrics.audioDurationSec = audioRes.audioDurationSec;
          if (audioRes.durationDeltaSec !== undefined) {
            metrics.durationDeltaSec = audioRes.durationDeltaSec;
            metrics.durationDeltaStatus = 'estimated';
          }
        } catch (err: any) {
          if (err?.name === 'AbortError') throw err;
          metrics.audioLoudnessStatus = 'unsupported';
          findings.push({
            id: 'audio_decode_unsupported',
            category: 'audio',
            severity: 'informational',
            title: tSvc(
              'Web Audio decode unavailable for this file',
              'Dekode audio Web Audio tidak tersedia untuk berkas ini'
            ),
            description: tSvc(
              'The browser could not decode the audio stream from this container/URL (external codec, CORS, or no audio track). Loudness & clipping checks were safely skipped.',
              'Browser tidak dapat mendekode stream audio dari container/URL ini (codec eksternal, CORS, atau tanpa track audio). Analisis loudness & clipping dilewati secara aman.'
            ),
            affectedAsset: tSvc('Primary video audio', 'Audio utama video'),
            fixHint: tSvc(
              'Use a local MP4 (AAC) container so loudness estimation can run on-device.',
              'Gunakan container MP4 (AAC) lokal agar estimasi loudness dapat dijalankan di perangkat.'
            ),
          });
        } finally {
          if (ctx) {
            releaseSharedAudioContext('preflight-qa');
          }
        }
      } else if (mediaBlob && mediaBlob.size > PREFLIGHT_QA_THRESHOLDS.maxAudioDecodeBytes) {
        metrics.audioLoudnessStatus = 'unsupported';
        findings.push({
          id: 'audio_decode_skipped_size',
          category: 'audio',
          severity: 'informational',
          title: tSvc(
            'Full audio decode skipped to preserve memory stability',
            'Dekode audio penuh dilewati demi kestabilan memori'
          ),
          description: tSvc(
            `File size exceeds the client-side analysis limit of ${Math.round(
              PREFLIGHT_QA_THRESHOLDS.maxAudioDecodeBytes / (1024 * 1024)
            )} MB.`,
            `Ukuran berkas melebihi batas analisis client-side ${Math.round(
              PREFLIGHT_QA_THRESHOLDS.maxAudioDecodeBytes / (1024 * 1024)
            )} MB.`
          ),
          affectedAsset: tSvc('Primary video audio', 'Audio utama video'),
          fixHint: tSvc(
            'Check audio levels in your editing software before exporting large files.',
            'Periksa level audio pada software editor Anda sebelum ekspor berkas berukuran besar.'
          ),
        });
      }
    }

    throwIfAborted(signal);
    onProgress?.({
      step: 'saving',
      label: tSvc('Saving Pre-Flight QA report...', 'Menyimpan laporan Pre-Flight QA...'),
      percent: 100,
    });

    const criticalCount = findings.filter((f) => f.severity === 'critical').length;
    const warningCount = findings.filter((f) => f.severity === 'warning').length;
    const report: PreflightReportDoc = {
      id: video.id,
      videoId: video.id,
      ownerUid: user?.id || video.ownerUid,
      fingerprint,
      status: criticalCount > 0 ? 'failed' : warningCount > 0 ? 'warnings' : 'passed',
      findings,
      metrics,
      acknowledgedWarnings: false,
      analyzedAt: new Date().toISOString(),
    };

    if (user && (user.id === report.ownerUid || user.role === 'admin')) {
      await dataService.setDocument('preflight_reports', video.id, report);
    }
    return report;
  } catch (err: any) {
    if (err?.name === 'AbortError') {
      return {
        id: video.id,
        videoId: video.id,
        ownerUid: user?.id || video.ownerUid,
        fingerprint,
        status: 'cancelled',
        findings: [],
        metrics,
        acknowledgedWarnings: false,
        analyzedAt: new Date().toISOString(),
      };
    }
    throw err;
  }
}
