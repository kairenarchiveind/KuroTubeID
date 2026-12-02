import React, { useEffect, useState, useCallback } from 'react';
import {
  CheckCircle2,
  XCircle,
  Subtitles,
  Volume2,
  History,
  Eye,
  Award,
  Layers,
  Pencil,
} from 'lucide-react';
import {
  getCreatorContributionQueue,
  reviewContributionSubmission,
  getTrackVersionHistory,
} from '../../services/contributionService';
import {
  getXRaySuggestionQueue,
  reviewXRaySuggestion,
  XRAY_CATEGORY_META,
} from '../../services/xrayService';
import { ContributionSubmissionDoc, XRaySuggestionDoc } from '../../types';
import { useToastStore } from '../../store/useToastStore';
import { eventBus } from '../../services/local/eventBus';
import { soundManager } from '../../services/soundManager';
import { useT } from '../../i18n';

export const StudioContributionsReview: React.FC = () => {
  const { language, t, tf } = useT();
  const addToast = useToastStore((s) => s.addToast);
  const [section, setSection] = useState<'tracks' | 'xray'>('tracks');
  const [queue, setQueue] = useState<ContributionSubmissionDoc[]>([]);
  const [xrayQueue, setXrayQueue] = useState<XRaySuggestionDoc[]>([]);
  const [loading, setLoading] = useState(true);
  const [previewItem, setPreviewItem] = useState<ContributionSubmissionDoc | null>(null);
  const [historyList, setHistoryList] = useState<ContributionSubmissionDoc[] | null>(null);
  const [rejectTargetId, setRejectTargetId] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState('');

  // Inline Edit & Approve modal state for X-Ray suggestions
  const [editingXray, setEditingXray] = useState<XRaySuggestionDoc | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDesc, setEditDesc] = useState('');
  const [editStart, setEditStart] = useState('0');
  const [editEnd, setEditEnd] = useState('10');

  const loadQueue = useCallback(async () => {
    setLoading(true);
    try {
      const [items, xrays] = await Promise.all([
        getCreatorContributionQueue(),
        getXRaySuggestionQueue({ status: 'all' }),
      ]);
      setQueue(items);
      setXrayQueue(xrays);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadQueue();
    const unsub = eventBus.subscribe((ev) => {
      if (
        ev.collection === 'contribution_submissions' ||
        ev.collection === 'tracks' ||
        ev.collection === 'xray_suggestions'
      ) {
        void loadQueue();
      }
    });
    return unsub;
  }, [loadQueue]);

  const handleApprove = async (sub: ContributionSubmissionDoc) => {
    try {
      await reviewContributionSubmission({
        submissionId: sub.id,
        decision: 'approved',
      });
      soundManager.playConfirm();
      addToast(
        tf("contributionApprovedAddedAsAnOfficial", "Kontribusi \"{label}\" disetujui & ditambahkan sebagai track resmi! (+50 EXP untuk {contributorName})", { label: sub.label, contributorName: sub.contributorName }),
        'success'
      );
      await loadQueue();
    } catch (err: any) {
      addToast(err?.message || t('Failed to approve contribution.', 'Gagal menyetujui kontribusi.'), 'error');
    }
  };

  const handleRejectSubmit = async (subId: string) => {
    try {
      await reviewContributionSubmission({
        submissionId: subId,
        decision: 'rejected',
        rejectionReason: rejectReason.trim() || t('Does not meet track quality standards.', 'Tidak sesuai standar kualitas track.'),
      });
      soundManager.playCancel();
      setRejectTargetId(null);
      setRejectReason('');
      addToast(t('Contribution rejected with reason sent to submitter.', 'Kontribusi ditolak beserta alasan untuk pengirim.'), 'info');
      await loadQueue();
    } catch (err: any) {
      addToast(err?.message || t('Failed to reject contribution.', 'Gagal menolak kontribusi.'), 'error');
    }
  };

  const handleShowHistory = async (sub: ContributionSubmissionDoc) => {
    const hist = await getTrackVersionHistory(sub.videoId, sub.type, sub.language);
    setHistoryList(hist);
  };

  const handleXRayDecision = async (
    sugg: XRaySuggestionDoc,
    decision: 'approve' | 'reject'
  ) => {
    try {
      await reviewXRaySuggestion(sugg.id, decision);
      if (decision === 'approve') soundManager.playConfirm();
      else soundManager.playCancel();
      addToast(
        decision === 'approve'
          ? tf("xRayCardApprovedPublished", "Kartu X-Ray \"{title}\" disetujui & diterbitkan.", { title: sugg.title })
          : t(`X-Ray suggestion "${sugg.title}" rejected.`, `Saran X-Ray "${sugg.title}" ditolak.`),
        decision === 'approve' ? 'success' : 'info'
      );
      await loadQueue();
    } catch (err: any) {
      addToast(err?.message || t('Failed to process X-Ray suggestion.', 'Gagal memproses saran X-Ray.'), 'error');
    }
  };

  const openXRayEditApprove = (s: XRaySuggestionDoc) => {
    setEditingXray(s);
    setEditTitle(s.title);
    setEditDesc(s.description);
    setEditStart(String(s.startSec));
    setEditEnd(String(s.endSec));
  };

  const handleConfirmXRayEditApprove = async () => {
    if (!editingXray) return;
    try {
      await reviewXRaySuggestion(editingXray.id, 'edit_approve', {
        title: editTitle,
        description: editDesc,
        startSec: Number(editStart),
        endSec: Number(editEnd),
      });
      soundManager.playConfirm();
      setEditingXray(null);
      addToast(t('X-Ray Card edited & published.', 'Kartu X-Ray disunting & diterbitkan.'), 'success');
      await loadQueue();
    } catch (err: any) {
      addToast(err?.message || t('Failed to save X-Ray edit.', 'Gagal menyimpan suntingan X-Ray.'), 'error');
    }
  };

  const pendingTracksCount = queue.filter((q) => q.status === 'pending').length;
  const pendingXrayCount = xrayQueue.filter((q) => q.status === 'pending').length;

  return (
    <div className="space-y-4">
      <div className="rounded-2xl bg-[#0b1324] border border-white/10 p-5 space-y-3">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Award className="w-4 h-4 text-[#38bdf8]" />
            {t('Community Contribution Review Queue', 'Antrean Review Kontribusi Komunitas')}
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            {t(
              'Review community subtitles, dubbing, and X-Ray Info Card suggestions before publishing to the watch page.',
              'Tinjau subtitle, sulih suara, serta saran Kartu Info X-Ray komunitas sebelum diterbitkan ke halaman tonton.'
            )}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSection('tracks')}
            data-testid="studio_review_tab_tracks"
            className={`min-h-[38px] px-3.5 rounded-xl text-xs font-bold flex items-center gap-1.5 border cursor-pointer ${
              section === 'tracks'
                ? 'bg-[#2596be] text-white border-[#38bdf8]'
                : 'bg-[#070b14] text-slate-300 border-white/10'
            }`}
          >
            <Subtitles className="w-3.5 h-3.5" />
            <span>{t('Subtitles & Audio', 'Subtitle & Audio')} ({pendingTracksCount} {t('pending', 'menunggu')})</span>
          </button>
          <button
            type="button"
            onClick={() => setSection('xray')}
            data-testid="studio_review_tab_xray"
            className={`min-h-[38px] px-3.5 rounded-xl text-xs font-bold flex items-center gap-1.5 border cursor-pointer ${
              section === 'xray'
                ? 'bg-[#2596be] text-white border-[#38bdf8]'
                : 'bg-[#070b14] text-slate-300 border-white/10'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>{t('X-Ray Suggestions', 'Saran X-Ray')} ({pendingXrayCount} {t('pending', 'menunggu')})</span>
          </button>
        </div>
      </div>

      {loading ? (
        <div className="h-36 rounded-2xl bg-[#0b1324] animate-pulse" />
      ) : section === 'xray' ? (
        xrayQueue.length === 0 ? (
          <div className="rounded-2xl bg-[#0b1324] border border-white/10 p-8 text-center text-xs text-slate-400">
            {t('No X-Ray Card suggestions submitted for your videos yet.', 'Belum ada saran Kartu X-Ray masuk untuk video Anda.')}
          </div>
        ) : (
          <div className="space-y-3">
            {xrayQueue.map((s) => (
              <div
                key={s.id}
                data-testid={`studio_xray_sugg_row_${s.id}`}
                className="rounded-2xl bg-[#0b1324] border border-white/10 p-4 space-y-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-white/10 text-[10px] font-bold text-[#38bdf8]">
                      {language === 'id' ? XRAY_CATEGORY_META[s.category].labelId : XRAY_CATEGORY_META[s.category].labelEn} • {s.startSec}s–{s.endSec}s
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        s.status === 'approved'
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : s.status === 'rejected'
                          ? 'bg-rose-500/20 text-rose-300'
                          : 'bg-amber-500/20 text-amber-300'
                      }`}
                    >
                      {s.status.toUpperCase()}
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-400">
                    {t('Proposer:', 'Pengusul:')} <strong className="text-slate-200">{s.proposerName}</strong>
                  </span>
                </div>

                <div>
                  <div className="text-xs text-slate-400">{s.videoTitle}</div>
                  <div className="text-sm font-bold text-white">{s.title}</div>
                  <p className="text-xs text-slate-300 mt-1">{s.description}</p>
                </div>

                {s.status === 'pending' && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    <button
                      type="button"
                      data-testid={`studio_approve_xray_${s.id}`}
                      onClick={() => void handleXRayDecision(s, 'approve')}
                      className="min-h-[38px] px-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      {t('Approve', 'Setujui')}
                    </button>
                    <button
                      type="button"
                      data-testid={`studio_edit_approve_xray_${s.id}`}
                      onClick={() => openXRayEditApprove(s)}
                      className="min-h-[38px] px-3.5 rounded-xl bg-[#183148] hover:bg-[#1f405e] text-[#38bdf8] text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                      {t('Edit & Approve', 'Edit & Setujui')}
                    </button>
                    <button
                      type="button"
                      data-testid={`studio_reject_xray_${s.id}`}
                      onClick={() => void handleXRayDecision(s, 'reject')}
                      className="min-h-[38px] px-3.5 rounded-xl bg-rose-600/20 hover:bg-rose-600/35 border border-rose-500/40 text-rose-200 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                    >
                      <XCircle className="w-4 h-4" />
                      {t('Reject', 'Tolak')}
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )
      ) : queue.length === 0 ? (
        <div className="rounded-2xl bg-[#0b1324] border border-white/10 p-8 text-center text-xs text-slate-400">
          {t('No incoming contributions for your videos yet.', 'Belum ada kontribusi masuk untuk video Anda.')}
        </div>
      ) : (
        <div className="space-y-3">
          {queue.map((sub) => (
            <div
              key={sub.id}
              data-testid={`studio_contrib_row_${sub.id}`}
              className="rounded-2xl bg-[#0b1324] border border-white/10 p-4 space-y-3"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-white/10 text-[10px] font-bold flex items-center gap-1">
                      {sub.type === 'subtitle' ? (
                        <Subtitles className="w-3 h-3 text-[#38bdf8]" />
                      ) : (
                        <Volume2 className="w-3 h-3 text-purple-300" />
                      )}
                      {sub.type.toUpperCase()} • {sub.language.toUpperCase()} • v{sub.version}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        sub.status === 'approved'
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : sub.status === 'rejected'
                          ? 'bg-rose-500/20 text-rose-300'
                          : 'bg-amber-500/20 text-amber-300'
                      }`}
                    >
                      {sub.status.toUpperCase()}
                    </span>
                  </div>
                  <div className="text-sm font-bold text-white">
                    {sub.videoTitle} — {sub.label}
                  </div>
                  <div className="text-xs text-slate-400">
                    {t('Contributor:', 'Kontributor:')} <span className="text-slate-200 font-semibold">{sub.contributorName}</span>
                    {sub.notes ? ` • "${sub.notes}"` : ''}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    data-sfx={previewItem?.id === sub.id ? 'cancel' : 'confirm'}
                    onClick={() => setPreviewItem(previewItem?.id === sub.id ? null : sub)}
                    className="min-h-[40px] px-3 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold flex items-center gap-1.5"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    {t('Preview', 'Pratinjau')}
                  </button>
                  <button
                    type="button"
                    data-sfx="confirm"
                    onClick={() => handleShowHistory(sub)}
                    className="min-h-[40px] px-3 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-semibold flex items-center gap-1.5"
                  >
                    <History className="w-3.5 h-3.5" />
                    {t('Version History', 'Riwayat Versi')}
                  </button>

                  {sub.status === 'pending' && (
                    <>
                      <button
                        type="button"
                        data-sfx="none"
                        data-testid={`studio_approve_contrib_${sub.id}`}
                        onClick={() => handleApprove(sub)}
                        className="min-h-[40px] px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        {t('Approve', 'Setujui')}
                      </button>
                      <button
                        type="button"
                        data-sfx="confirm"
                        data-testid={`studio_reject_contrib_${sub.id}`}
                        onClick={() => setRejectTargetId(sub.id)}
                        className="min-h-[40px] px-3.5 rounded-xl bg-rose-600/20 hover:bg-rose-600/35 border border-rose-500/40 text-rose-200 text-xs font-bold flex items-center gap-1.5"
                      >
                        <XCircle className="w-4 h-4" />
                        {t('Reject', 'Tolak')}
                      </button>
                    </>
                  )}
                </div>
              </div>

              {previewItem?.id === sub.id && (
                <div className="rounded-xl bg-[#070b14] border border-white/10 p-3 space-y-2">
                  {sub.type === 'subtitle' ? (
                    <pre className="text-[11px] font-mono text-slate-300 max-h-40 overflow-y-auto whitespace-pre-wrap">
                      {sub.rawText || t('WebVTT stored in blob.', 'WebVTT tersimpan di blob.')}
                    </pre>
                  ) : (
                    <audio controls src={sub.srcUrl} className="w-full h-10" />
                  )}
                </div>
              )}

              {rejectTargetId === sub.id && (
                <div className="flex flex-col sm:flex-row gap-2 pt-1">
                  <input
                    type="text"
                    value={rejectReason}
                    onChange={(e) => setRejectReason(e.target.value)}
                    placeholder={t('Write a clear rejection reason for the contributor...', 'Tulis alasan penolakan yang jelas bagi kontributor...')}
                    className="flex-1 min-h-[40px] px-3 rounded-xl bg-[#070b14] border border-rose-500/40 text-xs text-white"
                  />
                  <button
                    type="button"
                    data-sfx="none"
                    onClick={() => handleRejectSubmit(sub.id)}
                    className="min-h-[40px] px-4 rounded-xl bg-rose-600 text-white text-xs font-bold"
                  >
                    {t('Confirm Reject', 'Konfirmasi Tolak')}
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {editingXray && (
        <div className="fixed inset-0 z-[130] bg-black/75 flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-2xl bg-[#0b1324] border border-white/15 p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-bold text-white">{t('Edit & Approve X-Ray Suggestion', 'Edit & Setujui Saran X-Ray')}</h4>
              <button
                type="button"
                onClick={() => setEditingXray(null)}
                className="text-xs text-slate-400 hover:text-white cursor-pointer"
              >
                {t('Close', 'Tutup')}
              </button>
            </div>
            <input
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              className="w-full min-h-[40px] px-3 rounded-xl bg-[#070b14] border border-white/15 text-xs text-white"
            />
            <textarea
              rows={3}
              value={editDesc}
              onChange={(e) => setEditDesc(e.target.value)}
              className="w-full p-2.5 rounded-xl bg-[#070b14] border border-white/15 text-xs text-white"
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                type="number"
                value={editStart}
                onChange={(e) => setEditStart(e.target.value)}
                className="min-h-[38px] px-3 rounded-xl bg-[#070b14] border border-white/15 text-xs text-white"
              />
              <input
                type="number"
                value={editEnd}
                onChange={(e) => setEditEnd(e.target.value)}
                className="min-h-[38px] px-3 rounded-xl bg-[#070b14] border border-white/15 text-xs text-white"
              />
            </div>
            <button
              type="button"
              onClick={() => void handleConfirmXRayEditApprove()}
              className="w-full min-h-[42px] rounded-xl bg-emerald-600 text-white text-xs font-bold cursor-pointer"
            >
              {t('Save & Publish Card', 'Simpan & Terbitkan Kartu')}
            </button>
          </div>
        </div>
      )}

      {historyList && (
        <div className="fixed inset-0 z-[130] bg-black/75 flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-2xl bg-[#0b1324] border border-white/15 p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-bold text-white">{t('Track Version History', 'Riwayat Versi Track')}</h4>
              <button
                type="button"
                data-sfx="cancel"
                onClick={() => setHistoryList(null)}
                className="text-xs text-slate-400 hover:text-white"
              >
                {t('Close', 'Tutup')}
              </button>
            </div>
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {historyList.map((h) => (
                <div
                  key={h.id}
                  className="p-3 rounded-xl bg-[#070b14] border border-white/10 text-xs flex items-center justify-between"
                >
                  <div>
                    <div className="font-bold text-white">
                      v{h.version} • {h.label}
                    </div>
                    <div className="text-slate-400">{h.contributorName}</div>
                  </div>
                  <span className="font-bold uppercase text-[10px] text-[#38bdf8]">{h.status}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
