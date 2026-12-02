import React, { useEffect, useState } from 'react';
import { GitBranch, HelpCircle, BarChart3, CheckCircle2, XCircle, RotateCcw, Clock, ArrowRight } from 'lucide-react';
import {
  InteractiveChoice,
  InteractiveEventDoc,
  InteractivePathDoc,
} from '../../types';
import { useAppStore } from '../../store/useAppStore';
import { tx, txf } from '../../i18n';

interface InteractiveOverlayProps {
  activeEvent: InteractiveEventDoc | null;
  path: InteractivePathDoc | null;
  showPathSummary: boolean;
  onSelectChoice: (event: InteractiveEventDoc, choice: InteractiveChoice) => Promise<void> | void;
  onDismissEvent: () => void;
  onRestartFromStep: (stepIndex: number) => void;
  onClosePathSummary: () => void;
}

export const InteractiveOverlay: React.FC<InteractiveOverlayProps> = ({
  activeEvent,
  path,
  showPathSummary,
  onSelectChoice,
  onDismissEvent,
  onRestartFromStep,
  onClosePathSummary,
}) => {
  const language = useAppStore((s) => s.language);
  const [selectedChoice, setSelectedChoice] = useState<InteractiveChoice | null>(null);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setSelectedChoice(null);
    setSubmitting(false);
    if (activeEvent?.countdownSec && activeEvent.countdownSec > 0) {
      setCountdown(activeEvent.countdownSec);
    } else {
      setCountdown(null);
    }
  }, [activeEvent?.id]);

  // Countdown auto-select for Decision Points
  useEffect(() => {
    if (!activeEvent || selectedChoice || countdown === null) return;
    if (countdown <= 0) {
      const fallback = activeEvent.choices[0];
      if (fallback) {
        handleChoiceClick(fallback);
      }
      return;
    }
    const timer = setTimeout(() => {
      setCountdown((prev) => (prev !== null ? prev - 1 : null));
    }, 1000);
    return () => clearTimeout(timer);
  }, [activeEvent, selectedChoice, countdown]);

  const handleChoiceClick = async (choice: InteractiveChoice) => {
    if (!activeEvent || submitting) return;
    setSubmitting(true);
    setSelectedChoice(choice);
    try {
      await onSelectChoice(activeEvent, choice);
    } finally {
      setSubmitting(false);
    }
  };

  if (showPathSummary && path && path.steps.length > 0) {
    return (
      <div
        data-testid="interactive_path_summary_overlay"
        className="absolute inset-0 z-40 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
      >
        <div className="w-full max-w-lg rounded-2xl bg-[#0b1324] border border-[#38bdf8]/40 p-5 space-y-4 max-h-[88vh] overflow-y-auto shadow-2xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <GitBranch className="w-5 h-5 text-[#38bdf8]" />
              <h3 className="text-sm md:text-base font-extrabold text-white">
                {tx(language, "Your Story Path Map", "Peta Jalur Cerita Anda")}
              </h3>
            </div>
            <button
              type="button"
              data-sfx="cancel"
              onClick={onClosePathSummary}
              className="min-h-[36px] px-3 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold text-white"
            >
              {tx(language, "Close", "Tutup")}
            </button>
          </div>

          <div className="space-y-2">
            {path.steps.map((step, idx) => (
              <div
                key={`${step.eventId}_${idx}`}
                className="p-3 rounded-xl bg-[#070b14] border border-white/10 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="text-[11px] text-[#38bdf8] font-bold">
                    {txf(language, "step_2", "Langkah {value1}", { value1: idx + 1 })} • {Math.round(step.timestampSec)}s
                  </div>
                  <div className="text-xs font-semibold text-white truncate">{step.choiceLabel}</div>
                </div>
                <button
                  type="button"
                  data-sfx="navigation"
                  data-testid={`interactive_restart_step_${idx}`}
                  onClick={() => onRestartFromStep(idx)}
                  className="min-h-[38px] px-3 rounded-lg bg-[#2596be]/20 hover:bg-[#2596be]/35 border border-[#38bdf8]/40 text-[#38bdf8] text-[11px] font-bold flex items-center gap-1 shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  {tx(language, "Restart here", "Ulangi dari sini")}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!activeEvent) return null;

  const isQuiz = activeEvent.type === 'quiz';
  const isPoll = activeEvent.type === 'poll';
  const icon = isQuiz ? (
    <HelpCircle className="w-4 h-4 text-amber-300" />
  ) : isPoll ? (
    <BarChart3 className="w-4 h-4 text-emerald-300" />
  ) : (
    <GitBranch className="w-4 h-4 text-[#38bdf8]" />
  );

  return (
    <div
      data-testid={`interactive_overlay_${activeEvent.id}`}
      className="absolute inset-0 z-40 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 md:p-5"
    >
      <div className="w-full max-w-md rounded-2xl bg-[#0b1324]/95 border border-[#38bdf8]/40 p-4 md:p-5 space-y-3.5 shadow-2xl">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 text-[11px] font-bold text-white">
            {icon}
            {isQuiz
              ? 'Quiz Card'
              : isPoll
              ? 'Community Poll'
              : tx(language, "Decision Point", "Titik Keputusan")}
          </span>
          {countdown !== null && !selectedChoice && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 text-[11px] font-mono font-bold">
              <Clock className="w-3.5 h-3.5" />
              {countdown}s
            </span>
          )}
        </div>

        <h3 className="text-sm md:text-base font-extrabold text-white leading-snug">
          {activeEvent.prompt}
        </h3>

        <div className="space-y-2">
          {activeEvent.choices.map((choice) => {
            const isPicked = selectedChoice?.id === choice.id;
            const showResult = Boolean(selectedChoice);
            const highlightQuiz =
              showResult && isQuiz
                ? choice.isCorrect
                  ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                  : isPicked
                  ? 'bg-rose-500/20 border-rose-400 text-rose-200'
                  : 'bg-[#070b14] border-white/10 text-slate-400'
                : isPicked
                ? 'bg-[#2596be]/30 border-[#38bdf8] text-white'
                : 'bg-[#070b14] border-white/15 text-slate-100 hover:border-[#38bdf8]';

            return (
              <button
                key={choice.id}
                type="button"
                data-sfx="none"
                disabled={Boolean(selectedChoice) && !isQuiz && !isPoll}
                data-testid={`interactive_choice_${choice.id}`}
                onClick={() => handleChoiceClick(choice)}
                className={`w-full min-h-[44px] px-4 py-2.5 rounded-xl border text-left text-xs md:text-sm font-semibold flex items-center justify-between gap-2 transition-all ${highlightQuiz}`}
              >
                <span>{choice.label}</span>
                {showResult && isQuiz ? (
                  choice.isCorrect ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  ) : isPicked ? (
                    <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                  ) : null
                ) : (
                  <ArrowRight className="w-4 h-4 opacity-60 shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {selectedChoice && (isQuiz || isPoll) && (
          <div className="space-y-2.5 pt-1">
            {activeEvent.explanation && (
              <p className="text-xs text-slate-300 bg-white/5 border border-white/10 rounded-xl p-2.5">
                {activeEvent.explanation}
              </p>
            )}
            <button
              type="button"
              data-sfx="confirm"
              data-testid="interactive_continue_button"
              onClick={onDismissEvent}
              className="w-full min-h-[44px] rounded-xl bg-[#2596be] hover:bg-[#38bdf8] text-white text-xs font-bold"
            >
              {tx(language, "Continue Playback", "Lanjutkan Video")}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
