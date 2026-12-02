import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BookOpen,
  Brain,
  Check,
  Edit3,
  ExternalLink,
  RotateCcw,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { authService } from '../services';
import { Sm2QualityRating, StudyCardDoc, VocabularyEntryDoc } from '../types';
import {
  computeStudyStats,
  deleteVocabularyEntry,
  formatStudyTimestamp,
  getDueStudyCards,
  listStudyCards,
  listVocabularyEntries,
  reviewStudyCard,
  updateVocabularyEntry,
} from '../services/studyService';
import { useToastStore } from '../store/useToastStore';
import { soundManager } from '../services/soundManager';
import { useT, txf } from '../i18n';

export const StudyModePage: React.FC = () => {
  const navigate = useNavigate();
  const addToast = useToastStore((s) => s.addToast);
  const { language, t } = useT();
  const currentUser = authService.getCurrentUser();

  const [tab, setTab] = useState<'flashcards' | 'vocab'>('flashcards');
  const [loading, setLoading] = useState(true);
  const [entries, setEntries] = useState<VocabularyEntryDoc[]>([]);
  const [cards, setCards] = useState<StudyCardDoc[]>([]);

  // Flashcard session state
  const [flipped, setFlipped] = useState(false);
  const [reviewBusy, setReviewBusy] = useState(false);

  // Vocabulary filters & editing
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'newest' | 'alpha' | 'due'>('newest');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editMeaning, setEditMeaning] = useState('');
  const [editReading, setEditReading] = useState('');
  const [editWord, setEditWord] = useState('');

  const refreshStudyData = useCallback(async () => {
    setLoading(true);
    try {
      const [eList, cList] = await Promise.all([
        listVocabularyEntries(),
        listStudyCards(),
      ]);
      setEntries(eList);
      setCards(cList);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshStudyData();
  }, [refreshStudyData]);

  const stats = useMemo(() => computeStudyStats(cards), [cards]);
  const dueQueue = useMemo(() => getDueStudyCards(cards, entries), [cards, entries]);
  const activeCardItem = dueQueue[0] || null;
  const cardByVocabId = useMemo(
    () => new Map(cards.map((c) => [c.vocabularyId, c])),
    [cards]
  );

  const filteredEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = entries.filter((e) => {
      if (!q) return true;
      return (
        e.word.toLowerCase().includes(q) ||
        (e.meaning || '').toLowerCase().includes(q) ||
        (e.reading || '').toLowerCase().includes(q) ||
        e.contextLine.toLowerCase().includes(q)
      );
    });

    if (sortBy === 'alpha') {
      return [...list].sort((a, b) => a.word.localeCompare(b.word));
    }
    if (sortBy === 'due') {
      return [...list].sort((a, b) => {
        const da = Date.parse(cardByVocabId.get(a.id)?.dueDate || '') || 0;
        const db = Date.parse(cardByVocabId.get(b.id)?.dueDate || '') || 0;
        return da - db;
      });
    }
    return [...list].sort(
      (a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt)
    );
  }, [entries, searchQuery, sortBy, cardByVocabId]);

  const handleRateCard = async (quality: Sm2QualityRating) => {
    if (!activeCardItem || reviewBusy) return;
    setReviewBusy(true);
    try {
      const updated = await reviewStudyCard(activeCardItem.card.id, quality);
      soundManager.playConfirm();
      setFlipped(false);
      await refreshStudyData();
      addToast(
        quality < 3
          ? t(
              'Card rescheduled for tomorrow (1-day interval).',
              'Kartu dijadwalkan ulang besok (Interval 1 hari).'
            )
          : t(
              `Next interval: ${updated.intervalDays} ${updated.intervalDays === 1 ? 'day' : 'days'}.`,
              `Interval berikutnya: ${updated.intervalDays} hari.`
            ),
        'success'
      );
    } catch (err: any) {
      addToast(err?.message || t('Failed to record card review.', 'Gagal mencatat ulasan kartu.'), 'error');
    } finally {
      setReviewBusy(false);
    }
  };

  return (
    <div className="min-h-screen w-full min-w-0 max-w-lg mx-auto px-3 pt-4 pb-28 font-['KuroFont'] text-slate-100 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#242e44]">
        <div className="min-w-0 flex-1">
          <h1 className="text-base font-black text-white flex items-center gap-2 truncate">
            <BookOpen className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{t('Study Mode (Study & SM-2)', 'Mode Belajar (Study & SM-2)')}</span>
          </h1>
          <p className="text-[11px] text-slate-400 truncate">
            {t(
              'Subtitle-captured vocabulary & spaced repetition flashcards',
              'Kosakata tangkapan subtitle & flashcard pengulangan terjadwal'
            )}
          </p>
        </div>
      </div>

      {!currentUser ? (
        <div className="p-6 rounded-2xl bg-[#0e1526] border border-[#242e44] text-center space-y-3">
          <BookOpen className="w-8 h-8 text-emerald-400 mx-auto" />
          <h2 className="text-sm font-black text-white">
            {t('Sign In for Study Mode', 'Masuk Akun untuk Mode Belajar')}
          </h2>
          <p className="text-xs text-slate-400">
            {t(
              'Save vocabulary from the video player, practice with SM-2 Flashcards, and export your Anki CSV deck.',
              'Simpan kosakata dari pemutar video, latih dengan SM-2 Flashcards, dan ekspor dek Anki CSV Anda.'
            )}
          </p>
          <button
            type="button"
            onClick={() => navigate('/login')}
            className="min-h-[44px] px-5 rounded-xl bg-[#2596be] text-white text-xs font-bold cursor-pointer"
          >
            {t('Sign In Now', 'Masuk Sekarang')}
          </button>
        </div>
      ) : (
        <>
          {/* SM-2 Metrics Strip */}
          <div className="grid grid-cols-4 gap-2 text-center">
            <div className="p-2.5 rounded-xl bg-[#0e1526] border border-[#242e44]">
              <div className="text-[10px] text-slate-400">{t('Due Now', 'Jatuh Tempo')}</div>
              <div className="text-sm font-black text-amber-300 tabular-nums">{stats.dueNow}</div>
            </div>
            <div className="p-2.5 rounded-xl bg-[#0e1526] border border-[#242e44]">
              <div className="text-[10px] text-slate-400">{t('Today', 'Hari Ini')}</div>
              <div className="text-sm font-black text-[#38bdf8] tabular-nums">{stats.reviewedToday}</div>
            </div>
            <div className="p-2.5 rounded-xl bg-[#0e1526] border border-[#242e44]">
              <div className="text-[10px] text-slate-400">{t('Learning', 'Dipelajari')}</div>
              <div className="text-sm font-black text-white tabular-nums">{stats.learningCount}</div>
            </div>
            <div className="p-2.5 rounded-xl bg-[#0e1526] border border-[#242e44]">
              <div className="text-[10px] text-slate-400">{t('Mastered', 'Dikuasai')}</div>
              <div className="text-sm font-black text-emerald-400 tabular-nums">{stats.masteredCount}</div>
            </div>
          </div>

          {/* Sub-tabs */}
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              data-sfx="regular"
              onClick={() => setTab('flashcards')}
              className={`min-h-[42px] px-3 rounded-xl text-xs font-black border inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                tab === 'flashcards'
                  ? 'bg-[#38bdf8] text-[#050811] border-[#38bdf8]'
                  : 'bg-[#141824] border-[#242e44] text-slate-300'
              }`}
            >
              <Brain className="w-4 h-4" />
              <span>{t('SM-2 Flashcards', 'Flashcard SM-2')} ({dueQueue.length})</span>
            </button>
            <button
              type="button"
              data-sfx="regular"
              onClick={() => setTab('vocab')}
              className={`min-h-[42px] px-3 rounded-xl text-xs font-black border inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                tab === 'vocab'
                  ? 'bg-[#38bdf8] text-[#050811] border-[#38bdf8]'
                  : 'bg-[#141824] border-[#242e44] text-slate-300'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>{t('Vocabulary', 'Kosakata')} ({entries.length})</span>
            </button>
          </div>

          {loading ? (
            <div className="p-8 rounded-2xl bg-[#0e1526] border border-[#242e44] text-center text-xs text-slate-400">
              {t('Loading your study deck...', 'Memuat dek belajar Anda...')}
            </div>
          ) : tab === 'flashcards' ? (
            dueQueue.length === 0 || !activeCardItem ? (
              <div
                data-testid="study_flashcard_empty"
                className="p-6 rounded-2xl bg-[#0e1526] border border-[#242e44] text-center space-y-3"
              >
                <Check className="w-8 h-8 text-emerald-400 mx-auto" />
                <h2 className="text-sm font-black text-white">
                  {entries.length === 0
                    ? t('No Saved Vocabulary Yet', 'Belum Ada Kosakata Tersimpan')
                    : t('All Due Cards Completed!', 'Semua Kartu Jatuh Tempo Sudah Selesai!')}
                </h2>
                <p className="text-xs text-slate-400">
                  {entries.length === 0
                    ? t(
                        'Open any video and tap the Study button below the player to capture words from subtitles.',
                        'Buka video mana saja lalu ketuk tombol Belajar di bawah pemutar untuk menangkap kata dari subtitle.'
                      )
                    : t(
                        'The SM-2 algorithm has scheduled your next review session based on your mastery.',
                        'Algoritma SM-2 telah menjadwalkan sesi ulasan berikutnya berdasarkan penguasaan Anda.'
                      )}
                </p>
              </div>
            ) : (
              <div className="space-y-3" data-testid="study_flashcard_deck">
                <div
                  onClick={() => setFlipped((f) => !f)}
                  data-testid="study_flashcard_surface"
                  className="min-h-[220px] p-5 rounded-3xl bg-gradient-to-br from-[#0e1729] to-[#0b1120] border border-[#2b3b5e] flex flex-col items-center justify-center text-center gap-3 cursor-pointer select-none shadow-lg"
                >
                  <span className="px-2.5 py-0.5 rounded-full bg-[#2596be]/20 border border-[#38bdf8]/40 text-[#38bdf8] text-[10px] font-black uppercase">
                    {activeCardItem.entry.language} • Rep {activeCardItem.card.repetitions} • EF {activeCardItem.card.easeFactor}
                  </span>

                  <div className="text-2xl font-black text-white break-words">
                    {activeCardItem.entry.word}
                  </div>

                  {!flipped ? (
                    <span className="text-xs text-slate-400 mt-2">
                      {t(
                        'Tap card to reveal meaning, reading & context sentence',
                        'Ketuk kartu untuk melihat arti, bacaan, & konteks kalimat'
                      )}
                    </span>
                  ) : (
                    <div className="w-full pt-3 border-t border-[#1e2c48] space-y-2 text-left">
                      {activeCardItem.entry.reading && (
                        <div className="text-xs font-bold text-[#7dd3fc] text-center">
                          {activeCardItem.entry.reading}
                        </div>
                      )}
                      <div className="text-sm font-extrabold text-emerald-300 text-center">
                        {activeCardItem.entry.meaning ||
                          t('(No manual meaning added)', '(Belum diisi arti manual)')}
                      </div>
                      {activeCardItem.entry.contextLine && (
                        <p className="p-2.5 rounded-xl bg-[#090d16] border border-[#1f293d] text-xs text-slate-300 leading-relaxed">
                          &ldquo;{activeCardItem.entry.contextLine}&rdquo;
                        </p>
                      )}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(
                            `/watch/${activeCardItem.entry.videoId}?t=${Math.floor(activeCardItem.entry.timestampSec)}`
                          );
                        }}
                        className="w-full min-h-[36px] px-3 rounded-xl bg-[#141e33] border border-[#243250] text-[11px] font-bold text-[#38bdf8] inline-flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span className="truncate">
                          {t('Play at', 'Putar di')} {formatStudyTimestamp(activeCardItem.entry.timestampSec)} • {activeCardItem.entry.videoTitle}
                        </span>
                      </button>
                    </div>
                  )}
                </div>

                {flipped ? (
                  <div className="grid grid-cols-4 gap-2" data-testid="study_sm2_rating_row">
                    {(
                      [
                        {
                          q: 0 as Sm2QualityRating,
                          label: t('Again', 'Ulangi'),
                          sub: t('1 day', '1 hr'),
                          cls: 'bg-rose-950/50 border-rose-700/60 text-rose-200',
                        },
                        {
                          q: 2 as Sm2QualityRating,
                          label: t('Hard', 'Sulit'),
                          sub: t('1 day', '1 hr'),
                          cls: 'bg-amber-950/50 border-amber-700/60 text-amber-200',
                        },
                        {
                          q: 4 as Sm2QualityRating,
                          label: t('Good', 'Baik'),
                          sub: 'SM-2',
                          cls: 'bg-[#0e1b33] border-[#38bdf8]/50 text-[#38bdf8]',
                        },
                        {
                          q: 5 as Sm2QualityRating,
                          label: t('Easy', 'Mudah'),
                          sub: 'SM-2+',
                          cls: 'bg-emerald-950/50 border-emerald-600/60 text-emerald-300',
                        },
                      ]
                    ).map((btn) => (
                      <button
                        key={btn.q}
                        type="button"
                        disabled={reviewBusy}
                        data-testid={`study_sm2_rate_${btn.q}`}
                        onClick={() => handleRateCard(btn.q)}
                        className={`min-h-[52px] rounded-2xl border p-2 flex flex-col items-center justify-center cursor-pointer disabled:opacity-40 ${btn.cls}`}
                      >
                        <span className="text-xs font-black">{btn.label}</span>
                        <span className="text-[10px] opacity-80">{btn.sub}</span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setFlipped(true)}
                    className="w-full min-h-[46px] rounded-2xl bg-[#2596be] text-white text-xs font-black cursor-pointer"
                  >
                    {t('Show Answer', 'Tampilkan Jawaban')}
                  </button>
                )}
              </div>
            )
          ) : (
            <div className="space-y-3" data-testid="study_vocab_list_panel">
              <div className="flex items-center gap-2">
                <div className="relative flex-1 min-w-0">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t('Search word, reading, meaning...', 'Cari kata, bacaan, arti...')}
                    className="w-full min-h-[40px] rounded-xl bg-[#0e1526] border border-[#242e44] pl-8 pr-3 text-xs text-white outline-none"
                  />
                </div>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  aria-label={t('Sort vocabulary', 'Urutkan kosakata')}
                  className="min-h-[40px] rounded-xl bg-[#0e1526] border border-[#242e44] px-2.5 text-xs font-bold text-slate-200 outline-none"
                >
                  <option value="newest">{t('Newest', 'Terbaru')}</option>
                  <option value="alpha">A – Z</option>
                  <option value="due">{t('Due Date', 'Jatuh Tempo')}</option>
                </select>
              </div>

              {filteredEntries.length === 0 ? (
                <div className="p-6 rounded-2xl bg-[#0e1526] border border-[#242e44] text-center text-xs text-slate-400">
                  {t('No matching vocabulary found.', 'Tidak ada kosakata yang cocok.')}
                </div>
              ) : (
                <div className="space-y-2.5">
                  {filteredEntries.map((item) => {
                    const card = cardByVocabId.get(item.id);
                    const isEditing = editingId === item.id;
                    return (
                      <div
                        key={item.id}
                        className="p-3.5 rounded-2xl bg-[#0e1526] border border-[#242e44] space-y-2"
                      >
                        {isEditing ? (
                          <div className="space-y-2">
                            <input
                              type="text"
                              value={editWord}
                              onChange={(e) => setEditWord(e.target.value)}
                              className="w-full rounded-xl bg-[#090d16] border border-[#242e44] px-2.5 py-1.5 text-xs text-white outline-none"
                              placeholder={t('Word', 'Kata')}
                            />
                            <div className="grid grid-cols-2 gap-2">
                              <input
                                type="text"
                                value={editReading}
                                onChange={(e) => setEditReading(e.target.value)}
                                className="rounded-xl bg-[#090d16] border border-[#242e44] px-2.5 py-1.5 text-xs text-white outline-none"
                                placeholder={t('Reading / Romaji', 'Bacaan / Romaji')}
                              />
                              <input
                                type="text"
                                value={editMeaning}
                                onChange={(e) => setEditMeaning(e.target.value)}
                                className="rounded-xl bg-[#090d16] border border-[#242e44] px-2.5 py-1.5 text-xs text-white outline-none"
                                placeholder={t('Meaning', 'Arti')}
                              />
                            </div>
                            <div className="flex justify-end gap-2">
                              <button
                                type="button"
                                onClick={() => setEditingId(null)}
                                className="px-3 py-1 rounded-lg bg-slate-800 text-xs font-bold text-slate-300 inline-flex items-center gap-1 cursor-pointer"
                              >
                                <X className="w-3.5 h-3.5" />
                                <span>{t('Cancel', 'Batal')}</span>
                              </button>
                              <button
                                type="button"
                                onClick={async () => {
                                  await updateVocabularyEntry(item.id, {
                                    word: editWord,
                                    reading: editReading,
                                    meaning: editMeaning,
                                  });
                                  setEditingId(null);
                                  soundManager.playConfirm();
                                  await refreshStudyData();
                                  addToast(t('Vocabulary updated.', 'Kosakata diperbarui.'), 'success');
                                }}
                                className="px-3 py-1 rounded-lg bg-[#2596be] text-xs font-bold text-white inline-flex items-center gap-1 cursor-pointer"
                              >
                                <Check className="w-3.5 h-3.5" />
                                <span>{t('Save', 'Simpan')}</span>
                              </button>
                            </div>
                          </div>
                        ) : (
                          <>
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0">
                                <div className="flex items-center gap-2 flex-wrap">
                                  <span className="text-sm font-black text-white">{item.word}</span>
                                  {item.reading && (
                                    <span className="text-[11px] font-semibold text-[#7dd3fc]">
                                      ({item.reading})
                                    </span>
                                  )}
                                  <span className="px-1.5 py-0.5 rounded bg-[#141f35] text-[10px] font-bold uppercase text-slate-300">
                                    {item.language}
                                  </span>
                                </div>
                                {item.meaning && (
                                  <p className="text-xs font-bold text-emerald-300 mt-0.5">{item.meaning}</p>
                                )}
                              </div>
                              <div className="flex items-center gap-1 shrink-0">
                                <button
                                  type="button"
                                  aria-label={t('Edit vocabulary', 'Edit kosakata')}
                                  onClick={() => {
                                    setEditingId(item.id);
                                    setEditWord(item.word);
                                    setEditReading(item.reading || '');
                                    setEditMeaning(item.meaning || '');
                                  }}
                                  className="p-1.5 rounded-lg bg-[#141f35] text-slate-300 hover:text-white cursor-pointer"
                                >
                                  <Edit3 className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  aria-label={t('Delete vocabulary', 'Hapus kosakata')}
                                  onClick={async () => {
                                    await deleteVocabularyEntry(item.id);
                                    soundManager.playCancel();
                                    await refreshStudyData();
                                    addToast(t('Vocabulary deleted.', 'Kosakata dihapus.'), 'info');
                                  }}
                                  className="p-1.5 rounded-lg bg-rose-950/40 text-rose-300 hover:text-rose-200 cursor-pointer"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>

                            {item.contextLine && (
                              <p className="text-[11px] text-slate-300 bg-[#090d16] px-2.5 py-1.5 rounded-xl border border-[#1c263b]">
                                &ldquo;{item.contextLine}&rdquo;
                              </p>
                            )}

                            <div className="flex items-center justify-between gap-2 text-[10px] text-slate-400">
                              <span className="inline-flex items-center gap-1">
                                <RotateCcw className="w-3 h-3" />
                                <span>
                                  {txf(language, "intervalDEf", "Interval {value1} hr • EF {value2}", { value1: card?.intervalDays ?? 0, value2: card?.easeFactor ?? 2.5 })}
                                </span>
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  navigate(`/watch/${item.videoId}?t=${Math.floor(item.timestampSec)}`)
                                }
                                className="inline-flex items-center gap-1 font-bold text-[#38bdf8] hover:underline cursor-pointer"
                              >
                                <span>
                                  {t('Play', 'Putar')} {formatStudyTimestamp(item.timestampSec)}
                                </span>
                                <ExternalLink className="w-3 h-3" />
                              </button>
                            </div>
                          </>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
};
