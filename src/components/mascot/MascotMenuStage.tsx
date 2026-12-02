import React, { useMemo, useCallback } from 'react';
import {
  Sparkles,
  CloudRain,
  Ghost,
  Flame,
  Eye,
  Star,
  Heart,
  Cookie,
  Clapperboard,
  Smile,
} from 'lucide-react';
import { TakoMascot } from './TakoMascot';
import { MascotExpression } from '../../types';
import { useAppStore } from '../../store/useAppStore';
import { tx } from '../../i18n';

interface MascotMenuStageProps {
  compact?: boolean;
  disableIdleFloat?: boolean;
}

export const MascotMenuStage: React.FC<MascotMenuStageProps> = React.memo(({
  compact = false,
  disableIdleFloat = false,
}) => {
  const mascotMood = useAppStore((s) => s.mascotMood);
  const setMascotMood = useAppStore((s) => s.setMascotMood);
  const triggerMascotAction = useAppStore((s) => s.triggerMascotAction);
  const incrementMascotPetCount = useAppStore((s) => s.incrementMascotPetCount);
  const language = useAppStore((s) => s.language);

  const moods: {
    id: MascotExpression;
    label: string;
    Icon: React.FC<{ className?: string }>;
    color: string;
    activeBg: string;
  }[] = useMemo(
    () => [
      {
        id: 'happy',
        label: tx(language, "Happy", "Senang"),
        Icon: Sparkles,
        color: '#38bdf8',
        activeBg: 'bg-[#2596be]/25 border-[#38bdf8]',
      },
      {
        id: 'sad',
        label: tx(language, "Sad", "Sedih"),
        Icon: CloudRain,
        color: '#60a5fa',
        activeBg: 'bg-[#3b82f6]/25 border-[#60a5fa]',
      },
      {
        id: 'scared',
        label: tx(language, "Scared", "Takut"),
        Icon: Ghost,
        color: '#a855f7',
        activeBg: 'bg-[#8b5cf6]/25 border-[#c084fc]',
      },
      {
        id: 'angry',
        label: tx(language, "Angry", "Marah"),
        Icon: Flame,
        color: '#f43f5e',
        activeBg: 'bg-[#e11d48]/25 border-[#f43f5e]',
      },
      {
        id: 'jealous',
        label: tx(language, "Jealous", "Cemburu"),
        Icon: Eye,
        color: '#10b981',
        activeBg: 'bg-[#059669]/25 border-[#34d399]',
      },
      {
        id: 'excited',
        label: tx(language, "Excited", "Semangat"),
        Icon: Star,
        color: '#f59e0b',
        activeBg: 'bg-[#d97706]/25 border-[#fbbf24]',
      },
      {
        id: 'love',
        label: tx(language, "Love", "Cinta"),
        Icon: Heart,
        color: '#ec4899',
        activeBg: 'bg-[#db2777]/25 border-[#f472b6]',
      },
    ],
    [language]
  );

  const handleSelectMood = useCallback(
    (moodId: MascotExpression) => {
      setMascotMood(moodId);
    },
    [setMascotMood]
  );

  const handlePet = useCallback(() => {
    incrementMascotPetCount();
    triggerMascotAction('elus');
  }, [incrementMascotPetCount, triggerMascotAction]);

  const handleTickle = useCallback(() => {
    incrementMascotPetCount();
    triggerMascotAction('gelitik');
  }, [incrementMascotPetCount, triggerMascotAction]);

  const handleFeed = useCallback(() => {
    triggerMascotAction('snack');
  }, [triggerMascotAction]);

  return (
    <div
      style={{ backgroundColor: '#141824' }}
      className="w-full rounded-2xl bg-[#141824] border border-[#242e44] p-3.5 flex flex-col gap-3 font-['KuroFont'] select-none"
    >
      {/* Header Bar */}
      <div className="flex items-center justify-between pb-2 border-b border-[#242e44]">
        <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#38bdf8]">
          <Clapperboard className="w-3.5 h-3.5 text-[#38bdf8] shrink-0" />
          <span>{tx(language, "Kuro (Interactive)", "Kuro (Interaktif)")}</span>
        </span>
      </div>

      {/* Center Stage Pedestal with Interactive Mascot */}
      <div className="relative flex flex-col items-center justify-center pt-7 sm:pt-8 pb-1">
        <div className="relative flex items-center justify-center">
          <TakoMascot
            expression={mascotMood}
            size={compact ? 76 : 92}
            interactive={true}
            idleFloat={!disableIdleFloat}
            showSpeechOnTap={true}
            soundEnabled={true}
            useOutfitExpression={false}
          />
        </div>

        <span className="inline-flex items-center gap-1 text-[10px] text-slate-400 mt-2 text-center leading-none">
          <Sparkles className="w-3 h-3 text-[#38bdf8] shrink-0" />
          <span>{tx(language, "Tap Kuro to see reactions!", "Ketuk Kuro untuk melihat reaksinya!")}</span>
        </span>
      </div>

      {/* Quick Action Interactions */}
      <div className="grid grid-cols-3 gap-1.5">
        <button
          type="button"
          data-sfx="none"
          onClick={handlePet}
          className="min-h-[40px] flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl bg-[#2a1528] hover:bg-[#381b35] border border-[#6e2d5e] text-pink-300 text-[11px] font-bold leading-none cursor-pointer"
        >
          <Heart className="w-3.5 h-3.5 shrink-0" />
          <span>{tx(language, "Pet", "Elus")}</span>
        </button>

        <button
          type="button"
          data-sfx="none"
          onClick={handleTickle}
          className="min-h-[40px] flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl bg-[#102936] hover:bg-[#16384a] border border-[#225b73] text-cyan-300 text-[11px] font-bold leading-none cursor-pointer"
        >
          <Smile className="w-3.5 h-3.5 shrink-0" />
          <span>{tx(language, "Tickle", "Gelitik")}</span>
        </button>

        <button
          type="button"
          data-sfx="none"
          onClick={handleFeed}
          className="min-h-[40px] flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl bg-[#2b2010] hover:bg-[#3b2c15] border border-[#6b4d1b] text-amber-300 text-[11px] font-bold leading-none cursor-pointer"
        >
          <Cookie className="w-3.5 h-3.5 shrink-0" />
          <span>Snack</span>
        </button>
      </div>

      {/* Mood Selector */}
      <div className="flex flex-col gap-1.5 pt-2 border-t border-[#242e44]">
        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
          {tx(language, "Select Kuro Mood:", "Pilih Mood Kuro:")}
        </div>
        <div
          className={`grid gap-1.5 pb-0.5 ${
            compact ? 'grid-cols-2' : 'grid-cols-6'
          }`}
        >
          {moods.map((m, index) => {
            const isSelected = mascotMood === m.id;
            const MoodIcon = m.Icon;
            const spanClass = compact
              ? index === moods.length - 1
                ? 'col-span-2'
                : ''
              : index < 3
              ? 'col-span-2'
              : 'col-span-3';
            return (
              <button
                key={m.id}
                type="button"
                data-sfx="none"
                onClick={() => handleSelectMood(m.id)}
                className={`w-full inline-flex items-center justify-center gap-1 px-1.5 py-1.5 min-h-[34px] rounded-xl text-[11px] font-bold whitespace-nowrap leading-none cursor-pointer border ${spanClass} ${
                  isSelected
                    ? `${m.activeBg} text-white`
                    : 'bg-[#1a2234] border-[#2a3650] text-slate-300 hover:text-white hover:bg-[#222d44]'
                }`}
              >
                <MoodIcon className="w-3.5 h-3.5 shrink-0" />
                <span>{m.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
});
MascotMenuStage.displayName = 'MascotMenuStage';
