import React from 'react';
import { useT } from '../../i18n';

export type StudioCreationMode = 'video' | 'shorts' | 'live';

interface StudioModeBarProps {
  activeMode: StudioCreationMode;
  onSelectMode: (mode: StudioCreationMode) => void;
  floating?: boolean;
}

export const StudioModeBar: React.FC<StudioModeBarProps> = ({
  activeMode,
  onSelectMode,
  floating = true,
}) => {
  const { t } = useT();
  const modes: { id: StudioCreationMode; label: string }[] = [
    { id: 'video', label: 'Video' },
    { id: 'shorts', label: t('Shorts Video', 'Video Shorts') },
    { id: 'live', label: 'Live' },
  ];

  return (
    <div
      className={
        floating
          ? 'fixed bottom-3 left-0 right-0 z-40 flex justify-center px-3 pointer-events-none'
          : 'w-full flex justify-center px-3 py-2.5 bg-black/95 border-t border-white/10'
      }
    >
      <nav
        aria-label={t('KuroTube Studio Modes', 'Mode KuroTube Studio')}
        className="pointer-events-auto inline-flex items-center gap-1 px-1.5 py-1 rounded-full bg-slate-900/40 border border-white/35 backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_1px_rgba(255,255,255,0.4),0_10px_28px_rgba(0,0,0,0.36)] max-w-full overflow-x-auto no-scrollbar"
      >
        {modes.map((m) => {
          const isActive = activeMode === m.id;
          return (
            <button
              key={m.id}
              type="button"
              data-testid={`studio_mode_${m.id}`}
              data-sfx="regular"
              onClick={() => onSelectMode(m.id)}
              className={`kuro-press relative min-h-[36px] px-3.5 rounded-full text-xs sm:text-[13px] whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                isActive ? 'text-white font-bold' : 'text-white/85 hover:text-white font-medium'
              }`}
            >
              <span
                aria-hidden="true"
                className={`absolute inset-0 rounded-full bg-white/[0.24] border border-white/45 backdrop-blur-lg shadow-[inset_0_1px_1px_rgba(255,255,255,0.52),0_4px_14px_rgba(0,0,0,0.22)] transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'
                }`}
              />
              <span className="relative z-10">{m.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};
