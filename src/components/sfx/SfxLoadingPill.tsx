import React from 'react';
import { Volume2 } from 'lucide-react';
import { useSound } from '../../hooks/useSound';

export const SfxLoadingPill: React.FC = React.memo(() => {
  const { loadingState, enabled } = useSound();

  if (!enabled || loadingState.status !== 'loading') {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      data-testid="sfx_loading_indicator"
      className="pointer-events-none fixed bottom-16 left-3 z-40 inline-flex items-center gap-1.5 rounded-full bg-[#0e1526]/90 border border-[#2596be]/40 px-2.5 py-1 text-[10px] font-semibold text-slate-200 shadow-lg"
    >
      <Volume2 className="w-3 h-3 text-[#38bdf8] shrink-0" />
      <span>
        SFX {loadingState.loadedCount}/{loadingState.totalCount}
      </span>
    </div>
  );
});
SfxLoadingPill.displayName = 'SfxLoadingPill';
