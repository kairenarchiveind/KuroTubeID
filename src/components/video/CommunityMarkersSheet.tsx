import React, { useState } from 'react';
import { Check, ListOrdered, Plus, SkipForward, ThumbsUp, X } from 'lucide-react';
import { ChapterDoc, CommunitySuggestionDoc, CommunitySuggestionType } from '../../types';
import { formatPlaybackTime } from '../../hooks/usePlaybackPosition';
import {
  reviewCommunitySuggestion,
  submitCommunitySuggestion,
  toggleCommunitySuggestionVote,
} from '../../services/powerToolsService';
import { useToastStore } from '../../store/useToastStore';
import { authService } from '../../services';
import {
  AnimatedBackdrop,
  AnimatedBottomSheet,
  AnimatedExpandablePanel,
} from '../common/MotionPrimitives';
import { soundManager } from '../../services/soundManager';
import { useT } from '../../i18n';

interface CommunityMarkersSheetProps {
  videoId: string;
  isOwnerOrAdmin: boolean;
  currentTimeSec: number;
  durationSec: number;
  mergedChapters: ChapterDoc[];
  suggestions: CommunitySuggestionDoc[];
  onRefresh: () => Promise<void>;
  onSeekTo: (sec: number) => void;
  onClose: () => void;
}

export const CommunityMarkersSheet: React.FC<CommunityMarkersSheetProps> = ({
  videoId,
  isOwnerOrAdmin,
  currentTimeSec,
  durationSec,
  mergedChapters,
  suggestions,
  onRefresh,
  onSeekTo,
  onClose,
}) => {
  const { t, tf } = useT();
  const addToast = useToastStore((s) => s.addToast);
  const currentUser = authService.getCurrentUser();

  const [sugType, setSugType] = useState<CommunitySuggestionType>('chapter');
  const [label, setLabel] = useState('');
  const [startSec, setStartSec] = useState(Math.round(currentTimeSec));
  const [endSec, setEndSec] = useState(Math.min(Math.round(durationSec || currentTimeSec + 20), Math.round(currentTimeSec + 15)));
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    try {
      await submitCommunitySuggestion({
        videoId,
        type: sugType,
        label: label.trim() || (sugType === 'skip_intro' ? 'Skip Intro' : sugType === 'skip_outro' ? 'Skip Outro' : ''),
        startSec,
        endSec: sugType === 'chapter' ? undefined : endSec,
      });
      setLabel('');
      await onRefresh();
      soundManager.playConfirm();
      addToast(
        isOwnerOrAdmin
          ? t('Marker applied directly to video!', 'Penanda langsung diterapkan ke video!')
          : t('Suggestion submitted for community voting & owner approval.', 'Usulan dikirim untuk voting komunitas & persetujuan pemilik.'),
        'success'
      );
    } catch (err: any) {
      addToast(err?.message || t('Failed to submit suggestion.', 'Gagal mengirim usulan.'), 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const approvedSkips = suggestions.filter(
    (s) => s.status === 'approved' && (s.type === 'skip_intro' || s.type === 'skip_outro')
  );
  const pendingOrOther = suggestions.filter((s) => s.status !== 'rejected');

  return (
    <AnimatedBackdrop
      data-sfx="cancel"
      className="fixed inset-0 z-[95] bg-black/78 flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <AnimatedBottomSheet
        ariaLabel={t('Community Chapters & Skip Markers', 'Babak & Penanda Skip Komunitas')}
        onClick={(e) => e.stopPropagation()}
        className="w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl bg-[#0b1322] border border-[#223454] p-4 sm:p-5 space-y-4 text-slate-100 shadow-2xl max-h-[88vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-[#2596be]/20 border border-[#38bdf8]/40 text-[#38bdf8] flex items-center justify-center">
              <ListOrdered className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-black text-white">
                {t('Community Chapters & Skip Markers', 'Babak & Penanda Skip Komunitas')}
              </h3>
              <p className="text-[11px] text-slate-400">
                {t(
                  'Suggest chapters, skip intro/outro, vote, or approve as owner',
                  'Usulkan babak, lewati intro/outro, beri suara, atau setujui sebagai pemilik'
                )}
              </p>
            </div>
          </div>
          <button
            type="button"
            data-sfx="cancel"
            onClick={onClose}
            aria-label={t('Close', 'Tutup')}
            className="w-10 h-10 rounded-full hover:bg-white/10 text-slate-300 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Merged Chapters */}
        {mergedChapters.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-[11px] font-black uppercase tracking-wider text-slate-400">
              {tf("activeChapters", "Babak Aktif ({mergedChaptersCount})", { mergedChaptersCount: mergedChapters.length })}
            </h4>
            <div className="grid grid-cols-1 gap-1.5 max-h-40 overflow-y-auto">
              {mergedChapters.map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  data-sfx="navigation"
                  onClick={() => {
                    onSeekTo(ch.startSec);
                    onClose();
                  }}
                  className="w-full min-h-[42px] px-3 py-2 rounded-xl bg-[#101a2e] hover:bg-[#172642] border border-[#1c2b47] flex items-center justify-between gap-2 text-left cursor-pointer"
                >
                  <span className="text-xs font-bold text-white truncate">{ch.title}</span>
                  <span className="px-2 py-0.5 rounded bg-[#2596be]/20 text-[#38bdf8] text-[10px] font-mono font-bold shrink-0">
                    {formatPlaybackTime(ch.startSec)}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Approved Skip Markers */}
        {approvedSkips.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-[11px] font-black uppercase tracking-wider text-emerald-400">
              {t('Approved Skip Segments', 'Segmen Skip Disetujui')}
            </h4>
            <div className="space-y-1.5">
              {approvedSkips.map((m) => (
                <div
                  key={m.id}
                  className="px-3 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-between gap-2 text-xs"
                >
                  <div className="min-w-0">
                    <span className="font-bold text-emerald-200 block truncate">{m.label}</span>
                    <span className="text-[10px] text-emerald-300/80 font-mono">
                      {formatPlaybackTime(m.startSec)} → {formatPlaybackTime(m.endSec || m.startSec + 10)}
                    </span>
                  </div>
                  <button
                    type="button"
                    data-sfx="navigation"
                    onClick={() => {
                      onSeekTo(m.endSec || m.startSec + 10);
                      onClose();
                    }}
                    className="min-h-[36px] px-3 rounded-lg bg-emerald-500 text-[#050811] text-[11px] font-black flex items-center gap-1 shrink-0 cursor-pointer"
                  >
                    <SkipForward className="w-3.5 h-3.5" />
                    <span>{t('Skip', 'Lewati')}</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Propose form */}
        <form onSubmit={handleSubmit} className="p-3.5 rounded-2xl bg-[#101a2e] border border-[#1c2b47] space-y-2.5">
          <div className="text-xs font-bold text-white">{t('Propose New Marker', 'Usulkan Penanda Baru')}</div>
          <div className="grid grid-cols-3 gap-1.5">
            {(
              [
                { id: 'chapter', label: t('Chapter', 'Babak') },
                { id: 'skip_intro', label: 'Skip Intro' },
                { id: 'skip_outro', label: 'Skip Outro' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                data-sfx="regular"
                onClick={() => setSugType(opt.id)}
                className={`min-h-[38px] rounded-xl text-[11px] font-bold border cursor-pointer ${
                  sugType === opt.id
                    ? 'bg-[#2596be]/25 border-[#38bdf8] text-[#38bdf8]'
                    : 'bg-[#070b14] border-[#1f2e4d] text-slate-300'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[10px] text-slate-400 block mb-1">{t('Start (sec)', 'Mulai (detik)')}</label>
              <div className="flex items-center gap-1">
                <input
                  type="number"
                  min={0}
                  value={startSec}
                  onChange={(e) => setStartSec(Math.max(0, Number(e.target.value) || 0))}
                  className="w-full min-h-[38px] rounded-xl bg-[#070b14] border border-[#223456] px-2.5 text-xs text-white"
                />
                <button
                  type="button"
                  data-sfx="regular"
                  onClick={() => setStartSec(Math.round(currentTimeSec))}
                  className="min-h-[38px] px-2 rounded-xl bg-[#172542] text-[10px] font-bold text-[#38bdf8] cursor-pointer shrink-0"
                >
                  {t('Now', 'Saat Ini')}
                </button>
              </div>
            </div>
            <AnimatedExpandablePanel isOpen={sugType !== 'chapter'}>
              <div>
                <label className="text-[10px] text-slate-400 block mb-1">{t('End (sec)', 'Selesai (detik)')}</label>
                <input
                  type="number"
                  min={startSec + 2}
                  value={endSec}
                  onChange={(e) => setEndSec(Math.max(startSec + 2, Number(e.target.value) || startSec + 5))}
                  className="w-full min-h-[38px] rounded-xl bg-[#070b14] border border-[#223456] px-2.5 text-xs text-white"
                />
              </div>
            </AnimatedExpandablePanel>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="text"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              placeholder={
                sugType === 'chapter'
                  ? t('Chapter title (e.g., Main Discussion)', 'Judul babak (misal: Pembahasan Utama)')
                  : t('Label (e.g., Anime Intro / End Credits)', 'Label (misal: Intro Anime / Credit Akhir)')
              }
              className="flex-1 min-h-[42px] rounded-xl bg-[#070b14] border border-[#223456] px-3 text-xs text-white outline-none focus:border-[#38bdf8]"
            />
            <button
              type="submit"
              data-sfx="none"
              disabled={submitting}
              className="min-h-[42px] px-3.5 rounded-xl bg-[#2596be] text-white text-xs font-bold flex items-center gap-1 cursor-pointer shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>{t('Submit', 'Kirim')}</span>
            </button>
          </div>
        </form>

        {/* Community Voting & Owner Approval Queue */}
        <div className="space-y-2">
          <h4 className="text-[11px] font-black uppercase tracking-wider text-slate-400">
            {tf("communitySuggestions", "Usulan Komunitas ({pendingOrOtherCount})", { pendingOrOtherCount: pendingOrOther.length })}
          </h4>
          {pendingOrOther.length === 0 ? (
            <p className="text-xs text-slate-400 py-3 text-center">
              {t('No community marker suggestions for this video yet.', 'Belum ada usulan penanda komunitas untuk video ini.')}
            </p>
          ) : (
            <div className="space-y-2">
              {pendingOrOther.map((s) => {
                const voted = currentUser ? (s.upvoterUids || []).includes(currentUser.id) : false;
                return (
                  <div
                    key={s.id}
                    className="p-3 rounded-xl bg-[#101a2e] border border-[#1c2b47] flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="px-1.5 py-0.5 rounded bg-[#182744] text-[10px] font-bold text-[#38bdf8] uppercase">
                          {s.type.replace('_', ' ')}
                        </span>
                        <span
                          className={`px-1.5 py-0.5 rounded text-[10px] font-bold uppercase ${
                            s.status === 'approved'
                              ? 'bg-emerald-500/20 text-emerald-300'
                              : 'bg-amber-500/20 text-amber-300'
                          }`}
                        >
                          {s.status === 'approved' ? t('Approved', 'Disetujui') : t('Pending', 'Menunggu')}
                        </span>
                      </div>
                      <p className="text-xs font-bold text-white truncate mt-1">{s.label}</p>
                      <p className="text-[10px] text-slate-400 font-mono">
                        {formatPlaybackTime(s.startSec)}
                        {s.endSec ? ` → ${formatPlaybackTime(s.endSec)}` : ''} • {t('by', 'oleh')} {s.proposerName}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        data-sfx="none"
                        onClick={async () => {
                          try {
                            await toggleCommunitySuggestionVote(s.id);
                            await onRefresh();
                            if (voted) {
                              soundManager.playToggleOff();
                            } else {
                              soundManager.playToggleOn();
                            }
                          } catch (err: any) {
                            addToast(err?.message || t('Failed to vote.', 'Gagal memberi suara.'), 'warning');
                          }
                        }}
                        className={`min-h-[36px] px-2.5 rounded-lg text-xs font-bold border flex items-center gap-1 cursor-pointer ${
                          voted
                            ? 'bg-[#2596be]/25 border-[#38bdf8] text-[#38bdf8]'
                            : 'bg-[#070b14] border-[#223456] text-slate-300'
                        }`}
                      >
                        <ThumbsUp className="w-3.5 h-3.5" />
                        <span>{s.upvotes || 0}</span>
                      </button>

                      {isOwnerOrAdmin && s.status === 'pending' && (
                        <>
                          <button
                            type="button"
                            data-sfx="none"
                            aria-label={t('Approve suggestion', 'Setujui usulan')}
                            onClick={async () => {
                              await reviewCommunitySuggestion(s.id, 'approved');
                              await onRefresh();
                              soundManager.playConfirm();
                              addToast(t('Marker approved & merged into video!', 'Penanda disetujui & digabung ke video!'), 'success');
                            }}
                            className="w-9 h-9 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 flex items-center justify-center cursor-pointer"
                          >
                            <Check className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            data-sfx="none"
                            aria-label={t('Reject suggestion', 'Tolak usulan')}
                            onClick={async () => {
                              await reviewCommunitySuggestion(s.id, 'rejected');
                              await onRefresh();
                              soundManager.playCancel();
                              addToast(t('Suggestion rejected.', 'Usulan ditolak.'), 'info');
                            }}
                            className="w-9 h-9 rounded-lg bg-rose-500/20 border border-rose-500/40 text-rose-300 flex items-center justify-center cursor-pointer"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </AnimatedBottomSheet>
    </AnimatedBackdrop>
  );
};
