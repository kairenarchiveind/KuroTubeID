import React, { useMemo, useRef, useState } from 'react';
import {
  AlertOctagon,
  AlertTriangle,
  CheckCircle2,
  FileWarning,
  Info,
  Loader2,
  Play,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import {
  PreflightCapabilityStatus,
  PreflightFinding,
  PreflightReportDoc,
  PreflightSeverity,
  TrackDoc,
  VideoDoc,
} from '../../types';
import {
  PREFLIGHT_QA_THRESHOLDS,
  PreflightProgressUpdate,
  acknowledgePreflightWarnings,
  runPreflightQa,
} from '../../services/preflightQaService';
import { formatDurationSec } from '../../utils/mediaProcessor';
import { useToastStore } from '../../store/useToastStore';
import { enSeed, useT } from '../../i18n';

interface PreflightQaPanelProps {
  video: VideoDoc;
  title: string;
  thumbnailUrl?: string;
  customThumbBlob?: Blob | null;
  tracks: TrackDoc[];
  currentFingerprint: string;
  report: PreflightReportDoc | null;
  onReportUpdated: (report: PreflightReportDoc | null) => void;
}

const CAPABILITY_LABEL: Record<PreflightCapabilityStatus, { textEn: string; textId: string; cls: string }> = {
  confirmed: { textEn: enSeed.ui.preflightQa.capability.confirmed, textId: 'Terkonfirmasi', cls: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30' },
  estimated: { textEn: enSeed.ui.preflightQa.capability.estimated, textId: 'Estimasi', cls: 'bg-sky-500/15 text-sky-300 border-sky-500/30' },
  unsupported: { textEn: enSeed.ui.preflightQa.capability.unsupported, textId: 'Tidak Didukung', cls: 'bg-slate-500/15 text-slate-300 border-slate-500/30' },
};

const SEVERITY_CONFIG: Record<
  PreflightSeverity,
  { labelEn: string; labelId: string; border: string; bg: string; badge: string; icon: React.ReactNode }
> = {
  critical: {
    labelEn: enSeed.ui.preflightQa.severity.critical,
    labelId: 'Kritis (Blokir Publikasi)',
    border: 'border-rose-500/45',
    bg: 'bg-rose-500/10',
    badge: 'bg-rose-500/20 text-rose-200',
    icon: <AlertOctagon className="w-4 h-4 text-rose-400 shrink-0" />,
  },
  warning: {
    labelEn: enSeed.ui.preflightQa.severity.warning,
    labelId: 'Peringatan (Bisa Diabaikan)',
    border: 'border-amber-500/40',
    bg: 'bg-amber-500/10',
    badge: 'bg-amber-500/20 text-amber-200',
    icon: <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />,
  },
  informational: {
    labelEn: enSeed.ui.preflightQa.severity.informational,
    labelId: 'Informasi',
    border: 'border-[#25324a]',
    bg: 'bg-[#0b1222]',
    badge: 'bg-sky-500/15 text-sky-300',
    icon: <Info className="w-4 h-4 text-sky-400 shrink-0" />,
  },
};

export const PreflightQaPanel: React.FC<PreflightQaPanelProps> = ({
  video,
  title,
  thumbnailUrl,
  customThumbBlob,
  tracks,
  currentFingerprint,
  report,
  onReportUpdated,
}) => {
  const { language, t, tf } = useT();
  const locale = language === 'id' ? 'id-ID' : 'en-US';
  const addToast = useToastStore((s) => s.addToast);
  const abortRef = useRef<AbortController | null>(null);

  const [running, setRunning] = useState(false);
  const [progress, setProgress] = useState<PreflightProgressUpdate | null>(null);
  const [runError, setRunError] = useState<string | null>(null);
  const [wasCancelled, setWasCancelled] = useState(false);

  const isStale = Boolean(report && report.fingerprint !== currentFingerprint);

  const counts = useMemo(() => {
    const findings = report?.findings || [];
    return {
      critical: findings.filter((f) => f.severity === 'critical').length,
      warning: findings.filter((f) => f.severity === 'warning').length,
      informational: findings.filter((f) => f.severity === 'informational').length,
    };
  }, [report]);

  const groupedFindings = useMemo(() => {
    const findings = report?.findings || [];
    return {
      critical: findings.filter((f) => f.severity === 'critical'),
      warning: findings.filter((f) => f.severity === 'warning'),
      informational: findings.filter((f) => f.severity === 'informational'),
    };
  }, [report]);

  const handleStartAnalysis = async () => {
    if (running) return;
    const ctrl = new AbortController();
    abortRef.current = ctrl;
    setRunning(true);
    setRunError(null);
    setWasCancelled(false);
    setProgress({ step: 'metadata', label: t('Starting Pre-Flight QA...', 'Memulai Pre-Flight QA...'), percent: 5 });

    try {
      const result = await runPreflightQa({
        video,
        titleOverride: title,
        thumbnailUrlOverride: thumbnailUrl,
        customThumbBlob,
        tracks,
        signal: ctrl.signal,
        onProgress: setProgress,
      });

      if (result.status === 'cancelled') {
        setWasCancelled(true);
        addToast(t('Pre-Flight QA analysis cancelled. Video draft stays safe.', 'Analisis Pre-Flight QA dibatalkan. Draf video tetap aman.'), 'info');
        return;
      }

      onReportUpdated(result);
      if (result.status === 'failed') {
        addToast(t('Critical issues found during Pre-Flight QA check.', 'Ditemukan masalah kritis pada pemeriksaan Pre-Flight QA.'), 'error');
      } else if (result.status === 'warnings') {
        addToast(t('Pre-Flight QA completed with some non-critical warnings.', 'Pre-Flight QA selesai dengan beberapa peringatan non-kritis.'), 'info');
      } else {
        addToast(t('Video passed all Pre-Flight QA checks!', 'Video lolos seluruh pemeriksaan Pre-Flight QA!'), 'success');
      }
    } catch (err: any) {
      setRunError(err?.message || t('Failed to run Pre-Flight QA media analysis.', 'Gagal menjalankan analisis media Pre-Flight QA.'));
    } finally {
      abortRef.current = null;
      setRunning(false);
    }
  };

  const handleCancelAnalysis = () => {
    abortRef.current?.abort();
  };

  const handleToggleAck = async () => {
    if (!report || isStale || counts.critical > 0) return;
    if (report.acknowledgedWarnings) {
      onReportUpdated({ ...report, acknowledgedWarnings: false });
      return;
    }
    const updated = await acknowledgePreflightWarnings(video.id, currentFingerprint);
    if (updated) {
      onReportUpdated(updated);
      addToast(t('Non-critical warnings acknowledged. Video is ready to publish.', 'Peringatan non-kritis dikonfirmasi. Video siap diterbitkan.'), 'success');
    }
  };

  const renderFindingCard = (item: PreflightFinding) => {
    const cfg = SEVERITY_CONFIG[item.severity];
    return (
      <div
        key={item.id}
        className={`rounded-xl border ${cfg.border} ${cfg.bg} p-3 space-y-1.5`}
      >
        <div className="flex items-start gap-2">
          {cfg.icon}
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="text-xs font-bold text-white leading-snug">{item.title}</span>
              <span className={`px-1.5 py-0.5 rounded text-[10px] font-semibold ${cfg.badge}`}>
                {item.category.toUpperCase()}
              </span>
            </div>
            <p className="text-[11px] text-slate-300 leading-relaxed mt-1">{item.description}</p>
            <div className="mt-1.5 flex flex-wrap items-center gap-2 text-[10px] text-slate-400">
              <span>{t('Asset:', 'Aset:')} {item.affectedAsset}</span>
              {item.timeRangeSec && (
                <span>
                  • {t('Time:', 'Waktu:')} {formatDurationSec(item.timeRangeSec[0])}–{formatDurationSec(item.timeRangeSec[1])}
                </span>
              )}
            </div>
            <div className="mt-1 text-[11px] text-sky-300 leading-snug">
              {t('Fix suggestion:', 'Saran perbaikan:')} {item.fixHint}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderCapBadge = (status: PreflightCapabilityStatus) => {
    const badge = CAPABILITY_LABEL[status];
    return (
      <span className={`px-1.5 py-0.5 rounded border text-[10px] font-semibold ${badge.cls}`}>
        {language === 'id' ? badge.textId : badge.textEn}
      </span>
    );
  };

  return (
    <div className="space-y-4">
      {/* Control Banner */}
      <div className="rounded-2xl border border-[#22304a] bg-[#090f1d] p-3.5 space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-sky-400 shrink-0" />
              <span>Pre-Flight QA (Client-Side)</span>
            </h4>
            <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">
              {t(
                'Checks metadata, thumbnail, subtitle overlap/speed, dark video frames, and audio levels on-device before publishing. Only critical issues block publishing; private drafts can always be saved.',
                'Memeriksa metadata, thumbnail, overlap/kecepatan subtitle, frame gelap video, dan level audio di perangkat sebelum diterbitkan. Hanya masalah kritis yang memblokir publikasi; draf pribadi selalu bebas disimpan.'
              )}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {running ? (
            <button
              type="button"
              data-testid="preflight_cancel_btn"
              onClick={handleCancelAnalysis}
              className="kuro-press min-h-[42px] px-4 rounded-full bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 text-rose-200 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <XCircle className="w-4 h-4" />
              <span>{t('Cancel Check', 'Batalkan Pemeriksaan')}</span>
            </button>
          ) : (
            <button
              type="button"
              data-testid="preflight_run_btn"
              onClick={handleStartAnalysis}
              className="kuro-press min-h-[42px] px-4 rounded-full bg-white hover:bg-slate-100 text-[#050811] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              {report ? <RotateCcw className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{report ? t('Re-run QA', 'Jalankan Ulang QA') : t('Start Pre-Flight QA', 'Mulai Pre-Flight QA')}</span>
            </button>
          )}
        </div>

        {running && progress && (
          <div className="space-y-1.5 pt-1">
            <div className="flex items-center justify-between text-[11px] text-sky-300">
              <span className="flex items-center gap-1.5">
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>{progress.label}</span>
              </span>
              <span className="font-mono">{progress.percent}%</span>
            </div>
            <div className="h-1.5 rounded-full bg-[#152036] overflow-hidden">
              <div
                className="h-full bg-sky-400 transition-all duration-200"
                style={{ width: `${Math.min(100, Math.max(5, progress.percent))}%` }}
              />
            </div>
          </div>
        )}

        {wasCancelled && !running && (
          <div className="rounded-xl bg-[#141c2f] border border-[#283652] px-3 py-2 text-[11px] text-slate-300">
            {t(
              'Check cancelled. You can retry anytime without losing draft changes.',
              'Pemeriksaan dibatalkan. Anda dapat mencoba lagi kapan saja tanpa kehilangan perubahan draf.'
            )}
          </div>
        )}

        {runError && (
          <div className="rounded-xl bg-rose-500/15 border border-rose-500/40 px-3 py-2 text-[11px] text-rose-200">
            {runError}
          </div>
        )}
      </div>

      {/* Stale warning banner */}
      {isStale && (
        <div
          data-testid="preflight_stale_banner"
          className="rounded-2xl border border-amber-500/45 bg-amber-500/10 p-3 flex items-start gap-2.5"
        >
          <FileWarning className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <div className="text-xs text-amber-100 leading-relaxed">
            {t(
              'Title, thumbnail, or track list changed since the last QA report. Re-run QA before publishing to keep results accurate.',
              'Judul, thumbnail, atau daftar track telah berubah sejak laporan QA terakhir. Jalankan ulang QA sebelum publikasi agar hasil tetap akurat.'
            )}
          </div>
        </div>
      )}

      {/* Report summary & metrics */}
      {report && report.status !== 'cancelled' && (
        <div className="space-y-3">
          {/* Capability & Threshold Matrix */}
          <div className="rounded-2xl border border-[#1d283d] bg-[#080e1a] p-3.5 space-y-2.5">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-2">
                {counts.critical > 0 ? (
                  <ShieldAlert className="w-4 h-4 text-rose-400" />
                ) : counts.warning > 0 ? (
                  <AlertTriangle className="w-4 h-4 text-amber-400" />
                ) : (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                )}
                <span className="text-xs font-bold text-white">
                  {counts.critical > 0
                    ? `${counts.critical} ${t('Critical', 'Kritis')} • ${counts.warning} ${t('Warnings', 'Peringatan')}`
                    : counts.warning > 0
                    ? tf("passedWithNoCriticalIssuesWarning", "Lolos tanpa isu kritis ({warning} peringatan)", { warning: counts.warning })
                    : t('All checks passed with no warnings', 'Semua pemeriksaan lulus tanpa peringatan')}
                </span>
              </div>
              <span className="text-[10px] text-slate-400">
                {new Date(report.analyzedAt).toLocaleTimeString(locale)}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-[11px]">
              <div className="rounded-xl bg-[#0e1628] border border-[#1d2a42] p-2.5 space-y-1">
                <div className="flex items-center justify-between gap-1">
                  <span className="text-slate-300 font-semibold">Audio RMS &amp; Peak</span>
                  {renderCapBadge(report.metrics.audioLoudnessStatus)}
                </div>
                <div className="text-slate-400">
                  {report.metrics.audioLoudnessStatus === 'unsupported'
                    ? t('Could not decode in this browser', 'Tidak terdekode di browser ini')
                    : `RMS ${report.metrics.estimatedRmsDbfs} dBFS • Peak ${report.metrics.peakDbfs} dBFS (${t('range', 'batas')} ${PREFLIGHT_QA_THRESHOLDS.loudnessTooQuietDbfs} ${t('to', 's.d.')} ${PREFLIGHT_QA_THRESHOLDS.loudnessTooLoudDbfs} dBFS)`}
                </div>
              </div>

              <div className="rounded-xl bg-[#0e1628] border border-[#1d2a42] p-2.5 space-y-1">
                <div className="flex items-center justify-between gap-1">
                  <span className="text-slate-300 font-semibold">{t('Video Frame Sampling', 'Sampling Frame Video')}</span>
                  {renderCapBadge(report.metrics.videoBlackFrameStatus)}
                </div>
                <div className="text-slate-400">
                  {report.metrics.videoBlackFrameStatus === 'unsupported'
                    ? t('Frame sampling unsupported / CORS blocked', 'Sampling frame tidak didukung/CORS')
                    : t(
                        `Dark ratio: ${Math.round((report.metrics.blackFrameRatio || 0) * 100)}% (max ${PREFLIGHT_QA_THRESHOLDS.maxSampledVideoFrames} sample points)`,
                        `Rasio gelap: ${Math.round((report.metrics.blackFrameRatio || 0) * 100)}% (maks ${PREFLIGHT_QA_THRESHOLDS.maxSampledVideoFrames} titik sampel)`
                      )}
                </div>
              </div>

              <div className="rounded-xl bg-[#0e1628] border border-[#1d2a42] p-2.5 space-y-1">
                <div className="flex items-center justify-between gap-1">
                  <span className="text-slate-300 font-semibold">{t('A/V Duration Delta', 'Selisih Durasi A/V')}</span>
                  {renderCapBadge(report.metrics.durationDeltaStatus)}
                </div>
                <div className="text-slate-400">
                  {report.metrics.durationDeltaSec !== undefined
                    ? `${t('Delta', 'Delta')} ${report.metrics.durationDeltaSec}${t('s', ' dtk')} (Audio ${report.metrics.audioDurationSec}s / Video ${report.metrics.videoDurationSec}s)`
                    : t('Requires audio decode + video metadata', 'Memerlukan dekode audio + metadata video')}
                </div>
              </div>

              <div className="rounded-xl bg-[#0e1628] border border-[#1d2a42] p-2.5 space-y-1">
                <div className="flex items-center justify-between gap-1">
                  <span className="text-slate-300 font-semibold">{t('Thumbnail & Subtitles', 'Thumbnail & Subtitle')}</span>
                  {renderCapBadge(report.metrics.thumbnailChecksStatus)}
                </div>
                <div className="text-slate-400">
                  {tf("aspectResolutionContrastHeuristicsOverlapCps", "Heuristik aspek/resolusi/kontras + overlap & batas {subtitleMaxCpsWarn} CPS", { subtitleMaxCpsWarn: PREFLIGHT_QA_THRESHOLDS.subtitleMaxCpsWarn })}
                </div>
              </div>
            </div>

            {/* Warning acknowledgment checkbox if non-critical warnings exist */}
            {counts.critical === 0 && counts.warning > 0 && !isStale && (
              <label className="mt-2 flex items-start gap-2.5 rounded-xl bg-amber-500/10 border border-amber-500/35 p-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  data-testid="preflight_ack_checkbox"
                  checked={report.acknowledgedWarnings}
                  onChange={handleToggleAck}
                  className="mt-0.5 w-4 h-4 accent-amber-400"
                />
                <span className="text-xs text-amber-100 leading-snug">
                  {t(
                    'I have reviewed the non-critical warnings below and still want to allow publishing this video.',
                    'Saya sudah meninjau peringatan non-kritis di bawah dan tetap ingin mengizinkan publikasi video ini.'
                  )}
                </span>
              </label>
            )}
          </div>

          {/* Grouped Findings */}
          {(['critical', 'warning', 'informational'] as PreflightSeverity[]).map((sev) => {
            const list = groupedFindings[sev];
            if (list.length === 0) return null;
            return (
              <div key={sev} className="space-y-2">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-1">
                  {language === 'id' ? SEVERITY_CONFIG[sev].labelId : SEVERITY_CONFIG[sev].labelEn} ({list.length})
                </div>
                {list.map(renderFindingCard)}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
