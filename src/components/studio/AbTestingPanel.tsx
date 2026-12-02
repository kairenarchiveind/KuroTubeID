import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  FlaskConical,
  History,
  ImagePlus,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  Square,
} from 'lucide-react';
import {
  applyAbVariantToCanonicalVideo,
  evaluateAbExperiment,
  getAbExperimentEvents,
  getAbExperimentForVideo,
  rollbackAbExperimentToBaseline,
  saveAbExperiment,
  updateAbExperimentLifecycle,
} from '../../services/abTestingService';
import { useToastStore } from '../../store/useToastStore';
import { AbDecisionResult, AbExperimentDoc, AbVariantConfig, VideoDoc } from '../../types';
import { safeMediaUrl, useMediaUrl } from '../../hooks/useMediaUrl';
import { useT } from '../../i18n';

interface AbTestingPanelProps {
  video: VideoDoc;
  onVideoUpdated?: (video: VideoDoc) => void;
}

const VariantThumbPreview: React.FC<{ src: string; alt: string }> = ({ src, alt }) => {
  const resolved = useMediaUrl(src);
  const url = safeMediaUrl(resolved, src) || './thumbnails/demo_vid_01.jpg';
  return (
    <img
      src={url}
      alt={alt}
      className="w-24 aspect-video rounded-lg object-cover border border-[#223457] shrink-0"
    />
  );
};

export const AbTestingPanel: React.FC<AbTestingPanelProps> = ({ video, onVideoUpdated }) => {
  const { t, tf } = useT();
  const addToast = useToastStore((s) => s.addToast);

  const [experiment, setExperiment] = useState<AbExperimentDoc | null>(null);
  const [decision, setDecision] = useState<AbDecisionResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [titleB, setTitleB] = useState('');
  const [thumbB, setThumbB] = useState('');
  const [enableThirdVariant, setEnableThirdVariant] = useState(false);
  const [thumbC, setThumbC] = useState('');
  const [minSamples, setMinSamples] = useState(100);
  const [previewIdx, setPreviewIdx] = useState(0);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const exp = await getAbExperimentForVideo(video.id);
      setExperiment(exp);
      if (exp) {
        const events = await getAbExperimentEvents(exp.id);
        setDecision(evaluateAbExperiment(exp, events));
        const v2 = exp.variants.find((v) => v.id === 'v2');
        const v3 = exp.variants.find((v) => v.id === 'v3');
        setTitleB(v2?.title || video.title);
        setThumbB(v2?.thumbnailUrl || video.thumbnailUrl);
        setEnableThirdVariant(Boolean(v3));
        setThumbC(v3?.thumbnailUrl || video.thumbnailUrl);
        setMinSamples(exp.minImpressionsPerVariant || 100);
      } else {
        setDecision(null);
        setTitleB(video.title);
        setThumbB(video.thumbnailUrl);
        setEnableThirdVariant(false);
        setThumbC(video.thumbnailUrl);
        setMinSamples(100);
      }
    } finally {
      setLoading(false);
    }
  }, [video.id, video.title, video.thumbnailUrl]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const draftVariants: AbVariantConfig[] = useMemo(() => {
    const baseTitle = experiment?.baselineTitle || video.title;
    const baseThumb = experiment?.baselineThumbnailUrl || video.thumbnailUrl;
    const list: AbVariantConfig[] = [
      {
        id: 'control',
        label: t('Control (A)', 'Kontrol (A)'),
        title: baseTitle,
        thumbnailUrl: baseThumb,
        isControl: true,
      },
      {
        id: 'v2',
        label: t('Variant B', 'Varian B'),
        title: titleB.trim() || baseTitle,
        thumbnailUrl: thumbB.trim() || baseThumb,
        isControl: false,
      },
    ];
    if (enableThirdVariant) {
      list.push({
        id: 'v3',
        label: t('Variant C', 'Varian C'),
        title: titleB.trim() || baseTitle,
        thumbnailUrl: thumbC.trim() || baseThumb,
        isControl: false,
      });
    }
    return list;
  }, [experiment, video.title, video.thumbnailUrl, titleB, thumbB, enableThirdVariant, thumbC, t]);

  const handleThumbUpload = (file: File | undefined, target: 'B' | 'C') => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        if (target === 'B') setThumbB(reader.result);
        else setThumbC(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveAndRun = async (startImmediately: boolean) => {
    setSaving(true);
    try {
      await saveAbExperiment({
        video,
        variants: draftVariants,
        minImpressionsPerVariant: minSamples,
        minWatchRatioVsControl: 0.7,
        startImmediately,
      });
      await loadData();
      addToast(
        startImmediately
          ? t('A/B experiment started!', 'Eksperimen A/B dijalankan!')
          : t('A/B experiment draft saved.', 'Draf eksperimen A/B disimpan.'),
        'success'
      );
    } catch (err: any) {
      addToast(err?.message || t('Failed to save A/B experiment.', 'Gagal menyimpan eksperimen A/B.'), 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleLifecycle = async (action: 'start' | 'pause' | 'stop') => {
    if (!experiment) return;
    setSaving(true);
    try {
      await updateAbExperimentLifecycle(experiment.id, action);
      await loadData();
      addToast(tf("experimentStatusUpdated", "Status eksperimen diperbarui ({action}).", { action }), 'info');
    } catch (err: any) {
      addToast(err?.message || t('Failed to update experiment status.', 'Gagal mengubah status eksperimen.'), 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleApplyWinner = async (variantId: string, manual: boolean) => {
    if (!experiment) return;
    setSaving(true);
    try {
      const res = await applyAbVariantToCanonicalVideo(experiment.id, variantId, manual);
      onVideoUpdated?.(res.video);
      await loadData();
      addToast(t('Winning variant applied to video!', 'Varian pemenang diterapkan ke video!'), 'success');
    } catch (err: any) {
      addToast(err?.message || t('Failed to apply winner.', 'Gagal menerapkan pemenang.'), 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleRollback = async () => {
    if (!experiment) return;
    setSaving(true);
    try {
      const res = await rollbackAbExperimentToBaseline(experiment.id);
      onVideoUpdated?.(res.video);
      await loadData();
      addToast(t('Title & thumbnail rolled back to baseline.', 'Judul & thumbnail dikembalikan ke baseline.'), 'info');
    } catch (err: any) {
      addToast(err?.message || t('Failed to rollback to baseline.', 'Gagal rollback ke baseline.'), 'error');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="p-4 rounded-2xl bg-[#091224] border border-[#1d2d4e] animate-pulse h-40" />
    );
  }

  const previewVariant = draftVariants[Math.min(previewIdx, draftVariants.length - 1)];

  return (
    <div
      data-testid="ab_testing_panel"
      className="space-y-4 text-slate-100 font-['KuroFont']"
    >
      {/* Header Status */}
      <div className="p-3.5 rounded-2xl bg-[#0a1428] border border-[#1e3257] flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2.5">
          <FlaskConical className="w-5 h-5 text-[#38bdf8]" />
          <div>
            <h3 className="text-sm font-black text-white">{t('Title & Thumbnail A/B Experiment', 'Eksperimen A/B Judul & Thumbnail')}</h3>
            <p className="text-[11px] text-slate-400">
              {t(
                'Max 3 thumbnail variants & 2 title variants • 95% Z-test significance + retention guardrail',
                'Maks 3 varian thumbnail & 2 varian judul • Uji signifikansi Z 95% + guardrail retensi'
              )}
            </p>
          </div>
        </div>
        {experiment && (
          <span className="px-2.5 py-1 rounded-full bg-[#2596be]/20 border border-[#38bdf8]/40 text-[10px] font-black uppercase text-[#38bdf8]">
            {experiment.status}
          </span>
        )}
      </div>

      {/* Live Preview Switcher */}
      <div className="p-3 rounded-2xl bg-[#071021] border border-[#1a2947] space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-extrabold text-slate-300">{t('Home Card Preview', 'Pratinjau Kartu Beranda')}</span>
          <div className="flex items-center gap-1">
            {draftVariants.map((v, idx) => (
              <button
                key={v.id}
                type="button"
                onClick={() => setPreviewIdx(idx)}
                className={`px-2 py-1 rounded-lg text-[10px] font-bold cursor-pointer ${
                  previewIdx === idx
                    ? 'bg-[#2596be] text-white'
                    : 'bg-[#101c34] text-slate-400 hover:text-white'
                }`}
              >
                {v.label}
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-3 p-2 rounded-xl bg-[#0c162b] border border-[#1f3052]">
          <VariantThumbPreview src={previewVariant.thumbnailUrl} alt={previewVariant.title} />
          <div className="min-w-0 flex-1">
            <span className="text-[10px] font-bold text-[#38bdf8]">{previewVariant.label}</span>
            <p className="text-xs font-bold text-white line-clamp-2 mt-0.5">{previewVariant.title}</p>
          </div>
        </div>
      </div>

      {/* Variant Editor */}
      <div className="p-3.5 rounded-2xl bg-[#0a1428] border border-[#1e3257] space-y-3">
        <div className="space-y-1">
          <label className="text-[11px] font-bold text-slate-300 block">
            {t('Variant B Title (Max 2 title variants total)', 'Judul Varian B (Maks 2 varian judul total)')}
          </label>
          <input
            type="text"
            value={titleB}
            onChange={(e) => setTitleB(e.target.value)}
            maxLength={120}
            className="w-full min-h-[40px] rounded-xl bg-[#060d1b] border border-[#223458] px-3 text-xs text-white outline-none focus:border-[#38bdf8]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-slate-300 block">{t('Variant B Thumbnail', 'Thumbnail Varian B')}</label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={thumbB}
                onChange={(e) => setThumbB(e.target.value)}
                placeholder={t('Thumbnail B URL / data', 'URL / data thumbnail B')}
                className="flex-1 min-h-[38px] rounded-xl bg-[#060d1b] border border-[#223458] px-2.5 text-[11px] text-white"
              />
              <label className="min-h-[38px] px-2.5 rounded-xl bg-[#13223e] border border-[#28406d] text-[11px] font-bold text-[#38bdf8] inline-flex items-center gap-1 cursor-pointer">
                <ImagePlus className="w-3.5 h-3.5" />
                <span>{t('Pick', 'Pilih')}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleThumbUpload(e.target.files?.[0], 'B')}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-[11px] font-bold text-slate-300">{t('Thumbnail Variant C', 'Varian Thumbnail C')}</label>
              <button
                type="button"
                onClick={() => setEnableThirdVariant((v) => !v)}
                className="text-[10px] font-bold text-[#38bdf8] hover:underline cursor-pointer"
              >
                {enableThirdVariant ? t('Disable C', 'Nonaktifkan C') : t('+ Add Variant C', '+ Tambah Varian C')}
              </button>
            </div>
            {enableThirdVariant && (
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={thumbC}
                  onChange={(e) => setThumbC(e.target.value)}
                  placeholder={t('Thumbnail C URL / data', 'URL / data thumbnail C')}
                  className="flex-1 min-h-[38px] rounded-xl bg-[#060d1b] border border-[#223458] px-2.5 text-[11px] text-white"
                />
                <label className="min-h-[38px] px-2.5 rounded-xl bg-[#13223e] border border-[#28406d] text-[11px] font-bold text-[#38bdf8] inline-flex items-center gap-1 cursor-pointer">
                  <ImagePlus className="w-3.5 h-3.5" />
                  <span>{t('Pick', 'Pilih')}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleThumbUpload(e.target.files?.[0], 'C')}
                    className="hidden"
                  />
                </label>
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 flex-wrap pt-1">
          <div className="flex items-center gap-2 text-[11px]">
            <span className="text-slate-400 font-bold">{t('Min Samples/Variant:', 'Sampel Min/Varian:')}</span>
            <select
              value={minSamples}
              onChange={(e) => setMinSamples(Number(e.target.value))}
              className="rounded-lg bg-[#060d1b] border border-[#223458] px-2 py-1 text-xs font-bold text-white"
            >
              <option value={30}>{t('30 (Quick Test)', '30 (Tes Cepat)')}</option>
              <option value={100}>{t('100 (Standard)', '100 (Standar)')}</option>
              <option value={250}>{t('250 (Strict)', '250 (Ketat)')}</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={saving}
              onClick={() => void handleSaveAndRun(false)}
              className="min-h-[38px] px-3 rounded-xl bg-[#13213d] border border-[#243963] text-xs font-bold text-slate-200 cursor-pointer"
            >
              {t('Save Draft', 'Simpan Draf')}
            </button>
            <button
              type="button"
              disabled={saving}
              data-testid="ab_start_btn"
              onClick={() => void handleSaveAndRun(true)}
              className="min-h-[38px] px-3.5 rounded-xl bg-[#2596be] hover:bg-[#38bdf8] text-xs font-extrabold text-white inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" />
              <span>{t('Run A/B Test', 'Jalankan Tes A/B')}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Telemetry & Statistical Verdict */}
      {experiment && decision && (
        <div
          data-testid="ab_telemetry_card"
          className="p-3.5 rounded-2xl bg-[#0a1428] border border-[#1e3257] space-y-3"
        >
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <h4 className="text-xs font-black text-white flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#38bdf8]" />
              <span>{t('Live Telemetry & Statistical Verdict', 'Telemetri Asli & Keputusan Statistik')}</span>
            </h4>
            <div className="flex items-center gap-1.5">
              {experiment.status === 'running' ? (
                <button
                  type="button"
                  onClick={() => void handleLifecycle('pause')}
                  className="px-2.5 py-1 rounded-lg bg-amber-500/20 border border-amber-400/40 text-[10px] font-bold text-amber-200 inline-flex items-center gap-1 cursor-pointer"
                >
                  <Pause className="w-3 h-3" />
                  <span>{t('Pause', 'Jeda')}</span>
                </button>
              ) : experiment.status === 'paused' ? (
                <button
                  type="button"
                  onClick={() => void handleLifecycle('start')}
                  className="px-2.5 py-1 rounded-lg bg-emerald-500/20 border border-emerald-400/40 text-[10px] font-bold text-emerald-200 inline-flex items-center gap-1 cursor-pointer"
                >
                  <Play className="w-3 h-3" />
                  <span>{t('Resume', 'Lanjut')}</span>
                </button>
              ) : null}
              {(experiment.status === 'running' || experiment.status === 'paused') && (
                <button
                  type="button"
                  onClick={() => void handleLifecycle('stop')}
                  className="px-2.5 py-1 rounded-lg bg-rose-950/60 border border-rose-500/40 text-[10px] font-bold text-rose-200 inline-flex items-center gap-1 cursor-pointer"
                >
                  <Square className="w-3 h-3" />
                  <span>{t('Stop', 'Hentikan')}</span>
                </button>
              )}
              {experiment.appliedVariantId && (
                <button
                  type="button"
                  onClick={() => void handleRollback()}
                  className="px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-600 text-[10px] font-bold text-slate-200 inline-flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>{t('Rollback Baseline', 'Rollback Baseline')}</span>
                </button>
              )}
            </div>
          </div>

          {/* Decision Verdict */}
          <div
            className={`p-2.5 rounded-xl border text-xs flex items-start gap-2 ${
              decision.status === 'winner_found'
                ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-100'
                : decision.status === 'guardrail_blocked'
                  ? 'bg-amber-950/40 border-amber-500/50 text-amber-100'
                  : 'bg-[#081022] border-[#213358] text-slate-300'
            }`}
          >
            {decision.status === 'winner_found' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            ) : decision.status === 'guardrail_blocked' ? (
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            ) : (
              <FlaskConical className="w-4 h-4 text-[#38bdf8] shrink-0 mt-0.5" />
            )}
            <div className="min-w-0 flex-1 space-y-1">
              <p className="font-bold">{decision.reason}</p>
              {decision.status === 'winner_found' && decision.leaderVariantId && (
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => void handleApplyWinner(decision.leaderVariantId!, false)}
                  className="mt-1 px-3 py-1.5 rounded-lg bg-emerald-600 text-[11px] font-extrabold text-white inline-flex items-center gap-1 cursor-pointer"
                >
                  <Award className="w-3.5 h-3.5" />
                  <span>{t('Apply Winner', 'Terapkan Pemenang')} ({decision.leaderVariantId})</span>
                </button>
              )}
            </div>
          </div>

          {/* Variant Metrics Rows */}
          <div className="space-y-2">
            {decision.metrics.map((m) => {
              const cfg = experiment.variants.find((v) => v.id === m.variantId);
              return (
                <div
                  key={m.variantId}
                  className="p-2.5 rounded-xl bg-[#071022] border border-[#1a2b4a] flex items-center justify-between gap-2 flex-wrap"
                >
                  <div className="min-w-0">
                    <span className="text-xs font-extrabold text-white">
                      {cfg?.label || m.variantId}
                    </span>
                    <div className="flex items-center gap-3 text-[11px] text-slate-300 mt-0.5 tabular-nums">
                      <span>{t('Impressions:', 'Impresi:')} {m.impressions}</span>
                      <span>{t('Clicks:', 'Klik:')} {m.clicks}</span>
                      <span className="text-[#38bdf8] font-bold">CTR: {(m.ctr * 100).toFixed(2)}%</span>
                      <span>{t('Avg Watch:', 'Rata Tonton:')} {m.avgWatchSec}s</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => void handleApplyWinner(m.variantId, true)}
                    className="px-2.5 py-1.5 rounded-lg bg-[#13223e] hover:bg-[#1b3057] border border-[#27406e] text-[10px] font-bold text-slate-200 cursor-pointer shrink-0"
                  >
                    {t('Select Manually', 'Pilih Manual')}
                  </button>
                </div>
              );
            })}
          </div>

          {/* Audit Log */}
          {experiment.auditLog?.length > 0 && (
            <div className="pt-1 border-t border-[#162542] space-y-1">
              <div className="text-[10px] font-bold text-slate-400 flex items-center gap-1">
                <History className="w-3 h-3" />
                <span>{t('Audit History', 'Riwayat Audit')} ({experiment.auditLog.length})</span>
              </div>
              <div className="max-h-24 overflow-y-auto space-y-1">
                {[...experiment.auditLog].reverse().slice(0, 5).map((a, idx) => (
                  <p key={idx} className="text-[10px] text-slate-400">
                    [{a.action}] {a.note}
                  </p>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
