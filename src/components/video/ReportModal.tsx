import React, { useState } from 'react';
import { Flag, CheckCircle2 } from 'lucide-react';
import { Modal } from '../common/Overlays';
import { Button } from '../common/Button';
import { submitReport } from '../../services/videoService';
import { useToastStore } from '../../store/useToastStore';
import { soundManager } from '../../services/soundManager';
import { enSeed, useT } from '../../i18n';

interface ReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  targetType: 'video' | 'comment' | 'channel' | 'user' | 'post' | 'message' | 'circle' | 'track' | 'contribution';
  targetId: string;
  targetTitle?: string;
}

const REPORT_REASONS = [
  { id: 'spam', en: enSeed.ui.reportReasons.spam, idLabel: 'Spam atau konten menyesatkan' },
  { id: 'copyright', en: enSeed.ui.reportReasons.copyright, idLabel: 'Pelanggaran hak cipta / re-upload' },
  { id: 'harassment', en: enSeed.ui.reportReasons.harassment, idLabel: 'Ujaran kebencian atau pelecehan' },
  { id: 'inappropriate', en: enSeed.ui.reportReasons.inappropriate, idLabel: 'Konten dewasa / kekerasan eksplisit' },
  { id: 'other', en: enSeed.ui.reportReasons.other, idLabel: 'Lainnya' },
];

export const ReportModal: React.FC<ReportModalProps> = ({
  isOpen,
  onClose,
  targetType,
  targetId,
  targetTitle,
}) => {
  const { isEn, t } = useT();
  const addToast = useToastStore((s) => s.addToast);
  const [reason, setReason] = useState(REPORT_REASONS[0].id);
  const [details, setDetails] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await submitReport(targetType, targetId, reason, details);
      soundManager.playConfirm();
      addToast(
        t('Your report has been sent to the KuroTube moderation team.', 'Laporan Anda telah dikirim ke tim moderasi KuroTube.'),
        'success'
      );
      setDetails('');
      onClose();
    } catch (err: any) {
      addToast(
        err?.message || t('Failed to submit report. Please sign in first.', 'Gagal mengirim laporan. Silakan masuk terlebih dahulu.'),
        'error'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="md"
      title={
        <div className="flex items-center gap-2 text-rose-400">
          <Flag className="w-4 h-4" />
          <span>{t('Report Content', 'Laporkan Konten')}</span>
        </div>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4 font-['KuroFont']">
        {targetTitle && (
          <div className="p-2.5 rounded-xl bg-[#0e121a] border border-[#242e44] text-xs text-slate-300 line-clamp-2">
            {targetTitle}
          </div>
        )}

        <div className="space-y-2">
          <label className="block text-xs font-bold text-slate-200">
            {t('Select Report Reason', 'Pilih Alasan Pelaporan')}
          </label>
          <div className="space-y-1.5">
            {REPORT_REASONS.map((r) => (
              <label
                key={r.id}
                data-sfx="regular"
                className={`flex items-center gap-2.5 p-2.5 rounded-xl border cursor-pointer transition-colors text-xs ${
                  reason === r.id
                    ? 'bg-[#2596be]/15 border-[#38bdf8] text-white'
                    : 'bg-[#0e121a] border-[#242e44] text-slate-300 hover:bg-[#1a2030]'
                }`}
              >
                <input
                  type="radio"
                  name="report_reason"
                  value={r.id}
                  checked={reason === r.id}
                  onChange={() => setReason(r.id)}
                  className="accent-[#38bdf8]"
                />
                <span>{isEn ? r.en : r.idLabel}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-slate-200">
            {t('Additional Details (Optional)', 'Detail Tambahan (Opsional)')}
          </label>
          <textarea
            rows={3}
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            placeholder={t('Describe the context or timestamp of the issue...', 'Jelaskan konteks atau menit yang bermasalah...')}
            className="w-full rounded-xl bg-[#0e121a] border border-[#242e44] focus:border-[#38bdf8] p-3 text-xs text-white placeholder-slate-500 outline-none resize-none"
          />
        </div>

        <div className="flex items-center justify-end gap-2 pt-2">
          <Button type="button" variant="ghost" size="sm" data-sfx="cancel" onClick={onClose}>
            {t('Cancel', 'Batal')}
          </Button>
          <Button
            type="submit"
            variant="primary"
            size="sm"
            data-sfx="none"
            isLoading={submitting}
            leftIcon={<CheckCircle2 className="w-4 h-4" />}
          >
            {t('Submit Report', 'Kirim Laporan')}
          </Button>
        </div>
      </form>
    </Modal>
  );
};
