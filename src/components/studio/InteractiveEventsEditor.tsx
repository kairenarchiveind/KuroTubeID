import React, { useEffect, useState, useCallback } from 'react';
import { GitBranch, Plus, Trash2, X, HelpCircle, BarChart3 } from 'lucide-react';
import {
  getVideoInteractiveEvents,
  saveInteractiveEvent,
  deleteInteractiveEvent,
} from '../../services/interactiveService';
import {
  InteractiveChoice,
  InteractiveEventDoc,
  InteractiveEventType,
} from '../../types';
import { useToastStore } from '../../store/useToastStore';
import { soundManager } from '../../services/soundManager';
import { useT } from '../../i18n';

interface InteractiveEventsEditorProps {
  open: boolean;
  videoId: string;
  videoTitle: string;
  onClose: () => void;
}

export const InteractiveEventsEditor: React.FC<InteractiveEventsEditorProps> = ({
  open,
  videoId,
  videoTitle,
  onClose,
}) => {
  const { t } = useT();
  const addToast = useToastStore((s) => s.addToast);
  const [events, setEvents] = useState<InteractiveEventDoc[]>([]);
  const [eventType, setEventType] = useState<InteractiveEventType>('decision');
  const [timestampSec, setTimestampSec] = useState(12);
  const [prompt, setPrompt] = useState('');
  const [countdownSec, setCountdownSec] = useState<number>(8);
  const [explanation, setExplanation] = useState('');
  const [choices, setChoices] = useState<InteractiveChoice[]>([
    { id: 'c1', label: t('Option A — Explore North Corridor', 'Pilihan A — Jelajahi Lorong Utara'), targetTimestampSec: 30, isCorrect: true },
    { id: 'c2', label: t('Option B — Return to Main Deck', 'Pilihan B — Kembali ke Dek Utama'), targetTimestampSec: 45, isCorrect: false },
  ]);

  const loadEvents = useCallback(async () => {
    if (!videoId) return;
    const list = await getVideoInteractiveEvents(videoId);
    setEvents(list);
  }, [videoId]);

  useEffect(() => {
    if (open) loadEvents();
  }, [open, loadEvents]);

  if (!open) return null;

  const handleAddChoice = () => {
    if (choices.length >= 4) return;
    setChoices((prev) => [
      ...prev,
      { id: `c_${Date.now()}`, label: `${t('Option', 'Pilihan')} ${prev.length + 1}`, targetTimestampSec: undefined },
    ]);
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    try {
      await saveInteractiveEvent({
        videoId,
        type: eventType,
        timestampSec,
        title: prompt.trim().slice(0, 48),
        prompt: prompt.trim(),
        choices: choices.filter((c) => c.label.trim().length > 0),
        countdownSec: eventType === 'decision' && countdownSec > 0 ? countdownSec : undefined,
        explanation: eventType === 'quiz' ? explanation.trim() || undefined : undefined,
      });
      setPrompt('');
      setExplanation('');
      soundManager.playConfirm();
      addToast(t('Interactive event saved!', 'Event interaktif disimpan!'), 'success');
      await loadEvents();
    } catch (err: any) {
      addToast(err?.message || t('Failed to save interactive event.', 'Gagal menyimpan event interaktif.'), 'error');
    }
  };

  return (
    <div
      className="fixed inset-0 z-[130] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-2xl rounded-2xl bg-[#0b1324] border border-white/15 overflow-hidden max-h-[90vh] flex flex-col">
        <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <GitBranch className="w-4 h-4 text-[#38bdf8]" />
              {t('Interactive Timeline Editor', 'Editor Timeline Interaktif')}
            </h3>
            <p className="text-xs text-slate-400 truncate">{videoTitle}</p>
          </div>
          <button
            type="button"
            data-sfx="cancel"
            onClick={onClose}
            className="min-w-[40px] min-h-[40px] rounded-xl flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-5 overflow-y-auto">
          <form onSubmit={handleCreate} className="rounded-xl bg-[#070b14] border border-white/10 p-4 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <div>
                <label className="block text-[11px] text-slate-400 mb-1">{t('Event Type', 'Jenis Event')}</label>
                <select
                  data-testid="studio_interactive_type_select"
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value as InteractiveEventType)}
                  className="w-full min-h-[40px] px-3 rounded-xl bg-[#0b1324] border border-white/15 text-xs text-white"
                >
                  <option value="decision">{t('Decision Point (Branch)', 'Decision Point (Cabang)')}</option>
                  <option value="quiz">Quiz Card</option>
                  <option value="poll">Poll Card</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] text-slate-400 mb-1">{t('Timestamp (Seconds)', 'Timestamp (Detik)')}</label>
                <input
                  type="number"
                  min={1}
                  value={timestampSec}
                  onChange={(e) => setTimestampSec(Math.max(1, Number(e.target.value) || 1))}
                  className="w-full min-h-[40px] px-3 rounded-xl bg-[#0b1324] border border-white/15 text-xs text-white"
                />
              </div>
              {eventType === 'decision' && (
                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">{t('Auto-Select Timer (Seconds)', 'Timer Auto-Pilih (Detik)')}</label>
                  <input
                    type="number"
                    min={0}
                    max={60}
                    value={countdownSec}
                    onChange={(e) => setCountdownSec(Number(e.target.value) || 0)}
                    className="w-full min-h-[40px] px-3 rounded-xl bg-[#0b1324] border border-white/15 text-xs text-white"
                  />
                </div>
              )}
            </div>

            <input
              type="text"
              data-testid="studio_interactive_prompt_input"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder={t('Question or interactive choice prompt...', 'Pertanyaan atau prompt pilihan interaktif...')}
              required
              className="w-full min-h-[42px] px-3 rounded-xl bg-[#0b1324] border border-white/15 text-xs text-white"
            />

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-300">
                <span>{t('Choice Options (2–4 options)', 'Opsi Pilihan (2–4 opsi)')}</span>
                {choices.length < 4 && (
                  <button
                    type="button"
                    data-sfx="confirm"
                    onClick={handleAddChoice}
                    className="text-[#38bdf8] hover:underline font-semibold"
                  >
                    {t('+ Add Option', '+ Tambah Opsi')}
                  </button>
                )}
              </div>
              {choices.map((ch, idx) => (
                <div key={ch.id} className="flex flex-wrap sm:flex-nowrap items-center gap-2">
                  <input
                    type="text"
                    value={ch.label}
                    onChange={(e) => {
                      const val = e.target.value;
                      setChoices((prev) => prev.map((c, i) => (i === idx ? { ...c, label: val } : c)));
                    }}
                    placeholder={`${t('Option', 'Opsi')} ${idx + 1}`}
                    className="flex-1 min-h-[38px] px-3 rounded-lg bg-[#0b1324] border border-white/15 text-xs text-white"
                  />
                  {eventType === 'decision' && (
                    <input
                      type="number"
                      min={0}
                      value={ch.targetTimestampSec ?? ''}
                      onChange={(e) => {
                        const val = e.target.value ? Number(e.target.value) : undefined;
                        setChoices((prev) =>
                          prev.map((c, i) => (i === idx ? { ...c, targetTimestampSec: val } : c))
                        );
                      }}
                      placeholder={t('Jump (sec)', 'Lompat (dtk)')}
                      className="w-28 min-h-[38px] px-2.5 rounded-lg bg-[#0b1324] border border-white/15 text-xs text-white"
                    />
                  )}
                  {eventType === 'quiz' && (
                    <label data-sfx="none" className="flex items-center gap-1 text-xs text-slate-300 shrink-0 px-2">
                      <input
                        type="checkbox"
                        checked={Boolean(ch.isCorrect)}
                        onChange={(e) => {
                          const checked = e.target.checked;
                          if (checked) {
                            soundManager.playToggleOn();
                          } else {
                            soundManager.playToggleOff();
                          }
                          setChoices((prev) =>
                            prev.map((c, i) => (i === idx ? { ...c, isCorrect: checked } : c))
                          );
                        }}
                      />
                      {t('Correct', 'Benar')}
                    </label>
                  )}
                </div>
              ))}
            </div>

            {eventType === 'quiz' && (
              <input
                type="text"
                value={explanation}
                onChange={(e) => setExplanation(e.target.value)}
                placeholder={t('Quiz answer explanation shown after viewer answers...', 'Penjelasan jawaban kuis setelah penonton menjawab...')}
                className="w-full min-h-[40px] px-3 rounded-xl bg-[#0b1324] border border-white/15 text-xs text-white"
              />
            )}

            <button
              type="submit"
              data-sfx="none"
              data-testid="studio_save_interactive_event_btn"
              className="min-h-[40px] px-4 rounded-xl bg-[#2596be] hover:bg-[#38bdf8] text-white text-xs font-bold inline-flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              {t('Add Event to Timeline', 'Tambahkan Event ke Timeline')}
            </button>
          </form>

          <div className="space-y-2">
            <h4 className="text-xs font-bold text-slate-300">
              {t('Active Events on Video', 'Event Aktif pada Video')} ({events.length})
            </h4>
            {events.length === 0 ? (
              <p className="text-xs text-slate-500">{t('No interactive events yet.', 'Belum ada event interaktif.')}</p>
            ) : (
              events.map((ev) => (
                <div
                  key={ev.id}
                  className="p-3 rounded-xl bg-[#070b14] border border-white/10 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-[11px] font-bold text-[#38bdf8]">
                      {ev.type === 'quiz' ? (
                        <HelpCircle className="w-3.5 h-3.5 text-amber-300" />
                      ) : ev.type === 'poll' ? (
                        <BarChart3 className="w-3.5 h-3.5 text-emerald-300" />
                      ) : (
                        <GitBranch className="w-3.5 h-3.5" />
                      )}
                      <span>@{ev.timestampSec}s</span>
                      <span className="uppercase">{ev.type}</span>
                    </div>
                    <div className="text-xs font-semibold text-white truncate">{ev.prompt}</div>
                    <div className="text-[11px] text-slate-400">
                      {ev.choices.map((c) => c.label).join(' • ')}
                    </div>
                  </div>
                  <button
                    type="button"
                    data-sfx="none"
                    onClick={async () => {
                      await deleteInteractiveEvent(ev.id);
                      soundManager.playCancel();
                      await loadEvents();
                    }}
                    className="p-2 rounded-lg hover:bg-rose-500/20 text-rose-400 shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
