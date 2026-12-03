import React, { useMemo, useState } from 'react';
import { BookOpen, Check, ExternalLink, Repeat, X } from 'lucide-react';
import { Language } from '../../types';
import { captureVocabularyEntry } from '../../services/studyService';
import { formatPlaybackTime } from '../../hooks/usePlaybackPosition';
import { useToastStore } from '../../store/useToastStore';
import { soundManager } from '../../services/soundManager';
import { AnimatedBackdrop, AnimatedBottomSheet } from '../common/MotionPrimitives';
import { tx, txf } from '../../i18n';

interface StudyCaptureSheetProps {
  videoId: string;
  videoTitle: string;
  language: Language;
  defaultLanguageCode?: string;
  currentTimeSec: number;
  cueText?: string;
  lineStartSec: number;
  lineEndSec: number;
  lineLoopActive: boolean;
  onToggleLineLoop: () => void;
  onOpenStudyPage: () => void;
  onClose: () => void;
}

export const StudyCaptureSheet: React.FC<StudyCaptureSheetProps> = ({
  videoId,
  videoTitle,
  language,
  defaultLanguageCode = 'ja',
  currentTimeSec,
  cueText = '',
  lineStartSec,
  lineEndSec,
  lineLoopActive,
  onToggleLineLoop,
  onOpenStudyPage,
  onClose,
}) => {
  const addToast = useToastStore((s) => s.addToast);
  const tokens = useMemo(
    () =>
      cueText
        .split(/(\s+|[.,!?;:"'()[\]{}「」『』、。]+)/)
        .map((t) => t.trim())
        .filter((t) => t.length > 0 && !/^[.,!?;:"'()[\]{}「」『』、。]+$/.test(t)),
    [cueText]
  );

  const [word, setWord] = useState<string>(() => tokens[0] || cueText.slice(0, 40) || '');
  const [reading, setReading] = useState<string>('');
  const [meaning, setMeaning] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [langCode, setLangCode] = useState<string>(defaultLanguageCode);
  const [saving, setSaving] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!word.trim() || saving) return;
    setSaving(true);
    try {
      const combinedMeaning = [meaning.trim(), notes.trim()].filter(Boolean).join(' — ');
      const res = await captureVocabularyEntry({
        word,
        reading,
        meaning: combinedMeaning || word.trim(),
        contextLine: cueText || videoTitle,
        language: langCode,
        videoId,
        videoTitle,
        timestampSec: currentTimeSec,
        lineStartSec,
        lineEndSec,
      });
      soundManager.playConfirm();
      addToast(
        res.deduplicated
          ? txf(language, 'studyVocabAlreadyExists', '"{word}" sudah ada — catatan & konteks diperbarui!', {
              word: res.entry.word,
            })
          : txf(language, 'studyVocabSaved', '"{word}" disimpan ke Kosakata & Kartu Flashcard!', {
              word: res.entry.word,
            }),
        'success'
      );
      onClose();
    } catch (err: any) {
      addToast(
        err?.message || tx(language, 'Sign in to save study vocabulary.', 'Masuk akun untuk menyimpan kosakata belajar.'),
        'error'
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <AnimatedBackdrop
      data-sfx="cancel"
      className="fixed inset-0 z-[95] bg-black/80 flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <AnimatedBottomSheet
        ariaLabel={tx(language, 'Capture Vocabulary & Loop Line', 'Tangkap Kosakata & Loop Baris')}
        onClick={(e) => e.stopPropagation()}
        className="w-full sm:max-w-md max-h-[88dvh] rounded-t-3xl sm:rounded-3xl bg-[#0b1322] border border-[#223454] p-4 space-y-3.5 text-slate-100 shadow-2xl overflow-y-auto"
      >
        <div className="flex items-center justify-between gap-2 border-b border-[#1c2b47] pb-2.5">
          <div className="min-w-0">
            <h2 className="text-sm font-black text-white flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{tx(language, 'Save Vocabulary (Study Mode)', 'Simpan Kosakata (Mode Belajar)')}</span>
            </h2>
            <p className="text-[11px] text-slate-400 truncate">
              {tx(language, 'Moment', 'Momen')} {formatPlaybackTime(currentTimeSec)} • {videoTitle}
            </p>
          </div>
          <button
            type="button"
            data-sfx="cancel"
            onClick={onClose}
            aria-label={tx(language, 'Close vocabulary form', 'Tutup form kosakata')}
            className="w-9 h-9 rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-300 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* One-tap Loop This Line action */}
        <div className="p-3 rounded-2xl bg-[#0e192e] border border-[#203356] flex items-center justify-between gap-2">
          <div className="min-w-0">
            <div className="text-xs font-extrabold text-white">
              {tx(language, 'Loop This Line', 'Loop Baris Ini')}
            </div>
            <div className="text-[10px] text-slate-400 tabular-nums">
              {tx(language, 'Repeat segment', 'Ulang segmen')} {formatPlaybackTime(lineStartSec)} –{' '}
              {formatPlaybackTime(lineEndSec)}
            </div>
          </div>
          <button
            type="button"
            data-sfx={lineLoopActive ? 'toggleOff' : 'toggleOn'}
            data-testid="study_capture_line_loop_btn"
            onClick={onToggleLineLoop}
            className={`min-h-[38px] px-3 rounded-xl text-[11px] font-extrabold border inline-flex items-center gap-1.5 cursor-pointer shrink-0 ${
              lineLoopActive
                ? 'bg-emerald-500/25 border-emerald-400 text-emerald-300'
                : 'bg-[#152238] border-[#263c63] text-slate-200'
            }`}
          >
            <Repeat className="w-3.5 h-3.5" />
            <span>
              {lineLoopActive
                ? tx(language, 'Loop Active', 'Loop Aktif')
                : tx(language, 'Loop Line', 'Loop Baris')}
            </span>
          </button>
        </div>

        {/* Clickable tokens from active cue */}
        {tokens.length > 0 && (
          <div className="space-y-1.5">
            <span className="text-[11px] font-bold text-slate-400 block">
              {tx(
                language,
                'Tap a word from the active subtitle or edit directly:',
                'Ketuk kata dari dialog aktif atau sunting langsung:'
              )}
            </span>
            <div className="flex flex-wrap gap-1.5">
              {tokens.slice(0, 18).map((tok, i) => (
                <button
                  key={`${tok}_${i}`}
                  type="button"
                  onClick={() => setWord(tok)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold border cursor-pointer ${
                    word === tok
                      ? 'bg-[#2596be]/25 border-[#38bdf8] text-[#38bdf8]'
                      : 'bg-[#10192b] border-[#213354] text-slate-200'
                  }`}
                >
                  {tok}
                </button>
              ))}
            </div>
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-2.5">
          <div className="grid grid-cols-3 gap-2">
            <div className="col-span-2">
              <label className="text-[11px] font-bold text-slate-400 block mb-1">
                {tx(language, 'Word / Phrase', 'Kata / Frasa')}
              </label>
              <input
                type="text"
                required
                value={word}
                onChange={(e) => setWord(e.target.value)}
                data-testid="study_word_input"
                placeholder={tx(language, 'e.g. ありがとう / nakama...', 'Mis. ありがとう / nakama...')}
                className="w-full rounded-xl bg-[#070d18] border border-[#24385c] px-3 py-2 text-xs text-white outline-none"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-slate-400 block mb-1">
                {tx(language, 'Language', 'Bahasa')}
              </label>
              <select
                value={langCode}
                onChange={(e) => setLangCode(e.target.value)}
                className="w-full rounded-xl bg-[#070d18] border border-[#24385c] px-2 py-2 text-xs text-white outline-none"
              >
                <option value="ja">JA</option>
                <option value="en">EN</option>
                <option value="id">ID</option>
                <option value="ko">KO</option>
                <option value="zh">ZH</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[11px] font-bold text-slate-400 block mb-1">
                {tx(language, 'Reading (Optional)', 'Cara Baca (Opsional)')}
              </label>
              <input
                type="text"
                value={reading}
                onChange={(e) => setReading(e.target.value)}
                placeholder={tx(language, 'e.g. arigatou', 'Mis. arigatou')}
                className="w-full rounded-xl bg-[#070d18] border border-[#24385c] px-3 py-2 text-xs text-white outline-none"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-slate-400 block mb-1">
                {tx(language, 'Meaning / Translation', 'Arti / Makna')}
              </label>
              <input
                type="text"
                value={meaning}
                onChange={(e) => setMeaning(e.target.value)}
                data-testid="study_meaning_input"
                placeholder={tx(language, 'e.g. Thank you', 'Mis. Terima kasih')}
                className="w-full rounded-xl bg-[#070d18] border border-[#24385c] px-3 py-2 text-xs text-white outline-none"
              />
            </div>
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-400 block mb-1">
              {tx(language, 'Additional Notes (Optional)', 'Catatan Tambahan (Opsional)')}
            </label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={tx(
                language,
                'Usage context or grammar notes...',
                'Konteks pemakaian atau tata bahasa...'
              )}
              className="w-full rounded-xl bg-[#070d18] border border-[#24385c] px-3 py-2 text-xs text-white outline-none"
            />
          </div>

          <div className="flex items-center gap-2 pt-1">
            <button
              type="button"
              onClick={onOpenStudyPage}
              className="min-h-[44px] px-3.5 rounded-xl bg-[#111c32] border border-[#24385c] text-xs font-bold text-[#38bdf8] inline-flex items-center gap-1 cursor-pointer"
            >
              <span>{tx(language, 'Open /study', 'Buka /study')}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
            <button
              type="submit"
              disabled={saving || !word.trim()}
              data-testid="study_save_vocab_btn"
              className="flex-1 min-h-[44px] rounded-xl bg-gradient-to-r from-[#2596be] to-[#38bdf8] text-[#050811] text-xs font-black inline-flex items-center justify-center gap-1.5 disabled:opacity-40 cursor-pointer"
            >
              <Check className="w-4 h-4" />
              <span>
                {saving
                  ? tx(language, 'Saving...', 'Menyimpan...')
                  : tx(language, 'Save to Flashcards', 'Simpan ke Flashcard')}
              </span>
            </button>
          </div>
        </form>
      </AnimatedBottomSheet>
    </AnimatedBackdrop>
  );
};
