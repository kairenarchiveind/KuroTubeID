import React, { useMemo, useState } from 'react';
import { X, Upload, Subtitles, Volume2, Search, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { WORLD_LANGUAGES, getWorldLanguageLabel } from '../../data/worldLanguages';
import { submitTrackContribution } from '../../services/contributionService';
import { ContributionSubmissionDoc, ContributionType } from '../../types';
import { useAppStore } from '../../store/useAppStore';
import { useToastStore } from '../../store/useToastStore';
import { soundManager } from '../../services/soundManager';
import { tx, txf } from '../../i18n';

interface ContributeTrackModalProps {
  open: boolean;
  videoId: string;
  videoTitle: string;
  contributionsDisabled?: boolean;
  initialType?: ContributionType;
  initialLanguage?: string;
  requestId?: string;
  onClose: () => void;
  onSubmitted?: (submission: ContributionSubmissionDoc) => void;
}

export const ContributeTrackModal: React.FC<ContributeTrackModalProps> = ({
  open,
  videoId,
  videoTitle,
  contributionsDisabled = false,
  initialType = 'subtitle',
  initialLanguage = 'id',
  requestId,
  onClose,
  onSubmitted,
}) => {
  const language = useAppStore((s) => s.language);
  const addToast = useToastStore((s) => s.addToast);

  const [trackType, setTrackType] = useState<ContributionType>(initialType);
  const [selectedLang, setSelectedLang] = useState<string>(initialLanguage || 'id');
  const [langQuery, setLangQuery] = useState('');
  const [label, setLabel] = useState(() => getWorldLanguageLabel(initialLanguage || 'id'));
  const [notes, setNotes] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [progressPct, setProgressPct] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const filteredLanguages = useMemo(() => {
    const q = langQuery.trim().toLowerCase();
    if (!q) return WORLD_LANGUAGES.slice(0, 60);
    return WORLD_LANGUAGES.filter(
      (l) => l.label.toLowerCase().includes(q) || l.code.toLowerCase().includes(q)
    ).slice(0, 60);
  }, [langQuery]);

  if (!open) return null;

  const handleLangSelect = (code: string) => {
    setSelectedLang(code);
    setLabel(getWorldLanguageLabel(code));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (contributionsDisabled) {
      setErrorMsg(
        tx(language, "Contributions are disabled for this video.", "Kreator menonaktifkan kontribusi untuk video ini.")
      );
      return;
    }
    if (!file) {
      setErrorMsg(
        tx(language, "Please select a track file first.", "Pilih file subtitle atau audio terlebih dahulu.")
      );
      return;
    }
    setSubmitting(true);
    setErrorMsg(null);
    setProgressPct(10);
    try {
      const res = await submitTrackContribution({
        videoId,
        type: trackType,
        language: selectedLang,
        label: label.trim() || getWorldLanguageLabel(selectedLang),
        fileName: file.name,
        blob: file,
        notes: notes.trim() || undefined,
        requestId,
        onProgress: (pct) => setProgressPct(pct),
      });
      soundManager.playConfirm();
      addToast(
        txf(language, "contributionSubmittedForCreatorReview", "Kontribusi {trackType} ({language}) dikirim ke antrean review kreator!", { trackType, language: res.language.toUpperCase() }),
        'success'
      );
      onSubmitted?.(res);
      onClose();
    } catch (err: any) {
      setErrorMsg(
        err?.message ||
          (tx(language, "Failed to submit contribution.", "Gagal mengirim kontribusi."))
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center bg-black/80 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={tx(language, "Submit Track Contribution", "Kirim Kontribusi Track")}
    >
      <div className="w-full max-w-lg rounded-2xl bg-[#0b1324] border border-white/15 shadow-2xl max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Upload className="w-4 h-4 text-[#38bdf8]" />
              {tx(language, "Contribute Subtitle / Audio Dub", "Kontribusi Subtitle / Dubbing")}
            </h2>
            <p className="text-xs text-slate-400 line-clamp-1 mt-0.5">{videoTitle}</p>
          </div>
          <button
            type="button"
            data-sfx="cancel"
            onClick={onClose}
            aria-label={tx(language, "Close contribution modal", "Tutup modal kontribusi")}
            className="min-w-[40px] min-h-[40px] rounded-xl flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4 overflow-y-auto">
          {contributionsDisabled && (
            <div className="flex items-start gap-2.5 p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>
                {tx(language, "The creator has disabled community contributions for this video.", "Kreator telah menonaktifkan kontribusi komunitas untuk video ini.")}
              </span>
            </div>
          )}

          {errorMsg && (
            <div className="flex items-start gap-2.5 p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-200 text-xs">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Type switcher */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              {tx(language, "Track Type", "Jenis Kontribusi")}
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                data-sfx="regular"
                data-testid="contrib_type_subtitle"
                onClick={() => {
                  setTrackType('subtitle');
                  setFile(null);
                }}
                className={`min-h-[44px] px-3 py-2 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 transition-all ${
                  trackType === 'subtitle'
                    ? 'bg-[#2596be]/20 border-[#38bdf8] text-[#38bdf8]'
                    : 'bg-[#070b14] border-white/10 text-slate-300 hover:border-white/25'
                }`}
              >
                <Subtitles className="w-4 h-4" />
                Subtitle (.vtt / .srt / .ass)
              </button>
              <button
                type="button"
                data-sfx="regular"
                data-testid="contrib_type_audio"
                onClick={() => {
                  setTrackType('audio');
                  setFile(null);
                }}
                className={`min-h-[44px] px-3 py-2 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 transition-all ${
                  trackType === 'audio'
                    ? 'bg-[#2596be]/20 border-[#38bdf8] text-[#38bdf8]'
                    : 'bg-[#070b14] border-white/10 text-slate-300 hover:border-white/25'
                }`}
              >
                <Volume2 className="w-4 h-4" />
                Audio Dub (.mp3 / .wav / .ogg)
              </button>
            </div>
          </div>

          {/* Language picker */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              {tx(language, "Target Language", "Bahasa Target")}
            </label>
            <div className="relative mb-1.5">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={langQuery}
                onChange={(e) => setLangQuery(e.target.value)}
                placeholder={
                  tx(language, "Search language (English, Indonesia, 日本語...)", "Cari bahasa (Indonesia, English, 日本語...)")
                }
                className="w-full min-h-[38px] pl-9 pr-3 rounded-xl bg-[#070b14] border border-white/10 text-xs text-white placeholder:text-slate-500 focus:border-[#38bdf8] outline-none"
              />
            </div>
            <select
              data-testid="contrib_language_select"
              value={selectedLang}
              onChange={(e) => handleLangSelect(e.target.value)}
              className="w-full min-h-[44px] px-3 rounded-xl bg-[#070b14] border border-white/10 text-xs text-white focus:border-[#38bdf8] outline-none"
            >
              {filteredLanguages.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.label} ({l.code})
                </option>
              ))}
            </select>
          </div>

          {/* Label */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              {tx(language, "Track Label", "Label Track")}
            </label>
            <input
              type="text"
              data-testid="contrib_label_input"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              placeholder={
                tx(language, "Example: English (Fansub)", "Contoh: Bahasa Indonesia (Fansub)")
              }
              className="w-full min-h-[44px] px-3 rounded-xl bg-[#070b14] border border-white/10 text-xs text-white placeholder:text-slate-500 focus:border-[#38bdf8] outline-none"
              required
            />
          </div>

          {/* File picker */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              {trackType === 'subtitle'
                ? tx(language, "Upload Subtitle File (.vtt, .srt, .ass)", "Unggah File Subtitle (.vtt, .srt, .ass)")
                : tx(language, "Upload Audio Dub File (.mp3, .wav, .ogg, .m4a, .webm)", "Unggah File Audio Dubbing (.mp3, .wav, .ogg, .m4a, .webm)")}
            </label>
            <input
              type="file"
              data-testid="contrib_file_input"
              accept={
                trackType === 'subtitle'
                  ? '.vtt,.srt,.ass,.ssa,text/vtt,text/plain'
                  : '.mp3,.wav,.ogg,.m4a,.webm,.mp4,audio/*'
              }
              onChange={(e) => {
                setFile(e.target.files?.[0] || null);
                setErrorMsg(null);
              }}
              className="w-full text-xs text-slate-300 file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-[#2596be]/20 file:text-[#38bdf8] hover:file:bg-[#2596be]/30 cursor-pointer bg-[#070b14] border border-white/10 rounded-xl p-2"
            />
            {file && (
              <p className="text-[11px] text-emerald-400 flex items-center gap-1 mt-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                {file.name} ({Math.max(1, Math.round(file.size / 1024))} KB)
              </p>
            )}
          </div>

          {/* Notes */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              {tx(language, "Notes for Creator (Optional)", "Catatan untuk Kreator (Opsional)")}
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={2}
              placeholder={
                tx(language, "Timing sync notes, translation glossary, or credits...", "Info sinkronisasi waktu, catatan penerjemahan, atau kredit tim...")
              }
              className="w-full p-3 rounded-xl bg-[#070b14] border border-white/10 text-xs text-white placeholder:text-slate-500 focus:border-[#38bdf8] outline-none resize-none"
            />
          </div>

          {submitting && (
            <div className="space-y-1">
              <div className="flex justify-between text-[11px] text-slate-300">
                <span>{tx(language, "Uploading contribution...", "Mengunggah kontribusi...")}</span>
                <span>{progressPct}%</span>
              </div>
              <div className="h-2 rounded-full bg-white/10">
                <div
                  className="h-full bg-[#38bdf8] transition-all duration-200"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          )}

          <div className="flex items-center justify-end gap-2 pt-2 border-t border-white/10">
            <button
              type="button"
              data-sfx="cancel"
              onClick={onClose}
              className="min-h-[44px] px-4 rounded-xl text-xs font-semibold text-slate-300 hover:bg-white/10 transition-colors"
            >
              {tx(language, "Cancel", "Batal")}
            </button>
            <button
              type="submit"
              data-sfx="none"
              data-testid="contrib_submit_button"
              disabled={submitting || contributionsDisabled || !file}
              className="min-h-[44px] px-5 rounded-xl bg-[#2596be] hover:bg-[#38bdf8] disabled:opacity-40 text-white text-xs font-bold flex items-center gap-2 transition-colors"
            >
              {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
              {tx(language, "Submit Contribution", "Kirim Kontribusi")}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
