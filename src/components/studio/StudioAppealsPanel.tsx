import React, { useCallback, useEffect, useState } from 'react';
import { AppealDoc, UserWarningDoc, VideoDoc } from '../../types';
import { AuthUser } from '../../services/types';
import { getMyAppealsAndWarnings, submitAppeal } from '../../services/studioAnalyticsService';
import { useToastStore } from '../../store/useToastStore';
import { AppealIcon, BanIcon, CheckIcon, WarnIcon } from '../icons/KuroIcons';
import { soundManager } from '../../services/soundManager';
import { getIntlLocale, useT } from '../../i18n';

interface StudioAppealsPanelProps {
  currentUser: AuthUser;
}

export const StudioAppealsPanel: React.FC<StudioAppealsPanelProps> = ({ currentUser }) => {
  const { language, t } = useT();
  const addToast = useToastStore((s) => s.addToast);
  const [appeals, setAppeals] = useState<AppealDoc[]>([]);
  const [warnings, setWarnings] = useState<UserWarningDoc[]>([]);
  const [removedVideos, setRemovedVideos] = useState<VideoDoc[]>([]);
  const [loading, setLoading] = useState(true);

  const [targetType, setTargetType] = useState<AppealDoc['targetType']>(
    currentUser.isBanned ? 'ban' : 'warning'
  );
  const [targetId, setTargetId] = useState(currentUser.id);
  const [reason, setReason] = useState('');
  const [evidenceNote, setEvidenceNote] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getMyAppealsAndWarnings(currentUser.id);
      setAppeals(res.appeals);
      setWarnings(res.warnings);
      setRemovedVideos(res.removedVideos);
      if (currentUser.isBanned) {
        setTargetType('ban');
        setTargetId(currentUser.id);
      } else if (res.removedVideos.length > 0) {
        setTargetType('video_removal');
        setTargetId(res.removedVideos[0].id);
      } else if (res.warnings.length > 0) {
        setTargetType('warning');
        setTargetId(res.warnings[0].id);
      }
    } finally {
      setLoading(false);
    }
  }, [currentUser.id, currentUser.isBanned]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleSubmitAppeal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    if (!reason.trim()) {
      addToast(t('Please write your appeal reason first.', 'Tuliskan alasan banding Anda terlebih dahulu.'), 'error');
      return;
    }
    setSubmitting(true);
    try {
      await submitAppeal({
        targetType,
        targetId,
        reason,
        evidenceNote,
      });
      setReason('');
      setEvidenceNote('');
      await loadData();
      soundManager.playConfirm();
      addToast(t('Appeal sent to Admin moderation team', 'Banding berhasil dikirim ke tim moderasi Admin'), 'success');
    } catch (err: any) {
      addToast(err?.message || t('Failed to submit appeal.', 'Gagal mengirim banding.'), 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-4 w-full min-w-0 font-['KuroFont']">
      {currentUser.isBanned && (
        <div className="p-3.5 rounded-2xl bg-rose-500/15 border border-rose-500/45 flex items-start gap-3">
          <BanIcon size={22} className="text-rose-400 shrink-0 mt-0.5" />
          <div className="space-y-1 text-xs min-w-0">
            <div className="font-bold text-rose-200">
              {t('Your Account is Suspended (Banned)', 'Akun Anda Sedang Ditangguhkan (Banned)')}
            </div>
            <p className="text-rose-100/90 break-words">
              {t('Reason:', 'Alasan:')} {currentUser.bannedReason || t('Community guidelines violation', 'Pelanggaran pedoman komunitas')}.{' '}
              {t(
                'New uploads and interactions are disabled until an Admin approves your appeal.',
                'Unggahan dan interaksi baru dinonaktifkan hingga banding disetujui Admin.'
              )}
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 w-full min-w-0">
        {/* Submit Appeal Form */}
        <form onSubmit={handleSubmitAppeal} className="p-3.5 rounded-2xl bg-[#101624] border border-[#242e44] space-y-3 w-full min-w-0">
          <div className="flex items-center gap-2 text-sm font-bold text-white">
            <AppealIcon size={18} className="text-[#38bdf8]" />
            <span>{t('Submit Moderation Appeal', 'Ajukan Banding Moderasi')}</span>
          </div>

          <div>
            <label htmlFor="appeal-type" className="block text-xs font-bold text-slate-300 mb-1">
              {t('Decision Type to Appeal', 'Jenis Keputusan yang Dibanding')}
            </label>
            <select
              id="appeal-type"
              value={targetType}
              onChange={(e) => setTargetType(e.target.value as any)}
              className="w-full min-h-[44px] rounded-xl bg-[#0b101b] border border-[#242e44] px-3 text-xs text-white"
            >
              <option value="ban">{t('Account Suspension (Ban)', 'Penangguhan Akun (Ban)')}</option>
              <option value="warning">{t('Moderation Warning', 'Peringatan Moderasi')}</option>
              <option value="video_removal">{t('Video Removal', 'Penghapusan Video')}</option>
            </select>
          </div>

          {targetType === 'video_removal' && removedVideos.length > 0 && (
            <div>
              <label htmlFor="appeal-target-vid" className="block text-xs font-bold text-slate-300 mb-1">
                {t('Select Removed Video', 'Pilih Video yang Dihapus')}
              </label>
              <select
                id="appeal-target-vid"
                value={targetId}
                onChange={(e) => setTargetId(e.target.value)}
                className="w-full min-h-[44px] rounded-xl bg-[#0b101b] border border-[#242e44] px-3 text-xs text-white"
              >
                {removedVideos.map((v) => (
                  <option key={v.id} value={v.id}>{v.title}</option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label htmlFor="appeal-reason" className="block text-xs font-bold text-slate-300 mb-1">
              {t('Appeal Reason', 'Alasan Banding')}
            </label>
            <textarea
              id="appeal-reason"
              rows={3}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder={t(
                'Explain why this moderation decision should be reconsidered...',
                'Jelaskan konteks mengapa keputusan moderasi perlu ditinjau ulang...'
              )}
              className="w-full rounded-xl bg-[#0b101b] border border-[#242e44] focus:border-[#38bdf8] p-3 text-xs text-white outline-none"
            />
          </div>

          <div>
            <label htmlFor="appeal-evidence" className="block text-xs font-bold text-slate-300 mb-1">
              {t('Additional Evidence Note (Optional)', 'Catatan Bukti Tambahan (Opsional)')}
            </label>
            <input
              id="appeal-evidence"
              type="text"
              value={evidenceNote}
              onChange={(e) => setEvidenceNote(e.target.value)}
              placeholder={t(
                'e.g. original work license permission or clip context',
                'Misal: izin lisensi karya orisinal atau konteks klip'
              )}
              className="w-full min-h-[44px] rounded-xl bg-[#0b101b] border border-[#242e44] px-3 text-xs text-white outline-none"
            />
          </div>

          <button
            type="submit"
            data-sfx="none"
            disabled={submitting}
            className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-xl bg-[#2596be] hover:bg-[#38bdf8] disabled:opacity-50 text-[#050811] text-xs font-bold cursor-pointer"
          >
            <CheckIcon size={15} />
            <span>{submitting ? t('Sending...', 'Mengirim...') : t('Submit Appeal Request', 'Kirim Permohonan Banding')}</span>
          </button>
        </form>

        {/* Warnings & Appeals Status */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#101624] border border-[#242e44] space-y-4">
          <h4 className="text-sm font-bold text-white">{t('Warning History & Appeal Status', 'Riwayat Peringatan & Status Banding')}</h4>

          {loading ? (
            <div className="h-24 rounded-xl bg-[#0b101b] animate-pulse" />
          ) : warnings.length === 0 && appeals.length === 0 && !currentUser.isBanned ? (
            <div className="p-5 rounded-xl bg-[#060b16] border border-dashed border-[#1d2c46] text-center space-y-2">
              <img
                src="./KuroCon.png"
                alt="Kuro Clean"
                decoding="sync"
                className="w-16 h-16 object-contain mx-auto"
              />
              <div className="text-xs font-bold text-emerald-300">{t('Clean Channel Status', 'Status Kanal Bersih')}</div>
              <p className="text-[11px] text-slate-400">
                {t('There are no active warnings or moderation sanctions on your account.', 'Tidak ada peringatan atau sanksi moderasi aktif pada akun Anda.')}
              </p>
            </div>
          ) : (
            <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
              {warnings.map((w) => (
                <div key={w.id} className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/35 space-y-1 text-xs">
                  <div className="flex items-center gap-1.5 font-bold text-amber-300">
                    <WarnIcon size={14} />
                    <span>{t('Moderation Warning', 'Peringatan Moderasi')}</span>
                  </div>
                  <p className="text-slate-200">{w.reason}</p>
                  <div className="text-[10px] text-slate-400">
                    {new Date(w.createdAt).toLocaleString(getIntlLocale(language))}
                  </div>
                </div>
              ))}

              {appeals.map((a) => (
                <div key={a.id} className="p-3 rounded-xl bg-[#0b101b] border border-[#242e44] space-y-1 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-white uppercase">{a.targetType}</span>
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                        a.status === 'approved'
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : a.status === 'rejected'
                          ? 'bg-rose-500/20 text-rose-300'
                          : 'bg-amber-500/20 text-amber-300'
                      }`}
                    >
                      {a.status}
                    </span>
                  </div>
                  <p className="text-slate-300">{a.reason}</p>
                  {a.reviewerNote && (
                    <p className="text-[11px] text-[#38bdf8]">{t('Reviewer Note:', 'Catatan Reviewer:')} {a.reviewerNote}</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
