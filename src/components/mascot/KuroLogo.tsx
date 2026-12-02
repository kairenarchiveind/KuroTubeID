import React from 'react';
import { TakoMascot } from './TakoMascot';
import { MascotExpression } from '../../types';

interface KuroLogoProps {
  expression?: MascotExpression;
  mascotSize?: number;
  className?: string;
  showWordmark?: boolean;
}

export const KuroLogo: React.FC<KuroLogoProps> = React.memo(({
  expression = 'winking',
  mascotSize = 32,
  className = '',
  showWordmark = true,
}) => {
  // Refined proportional height: noticeably sleeker and not too big (15px for mascotSize 32)
  const wordmarkHeight = Math.max(13, Math.round(mascotSize * 0.46));

  return (
    <div className={`inline-flex items-center gap-2 select-none shrink-0 ${className}`}>
      {/* Official Chibi Mascot Icon (KuroCon.png) as clean brand logo */}
      <div
        className="shrink-0 flex items-center justify-center relative pointer-events-none"
        style={{ width: mascotSize, height: mascotSize }}
      >
        <TakoMascot
          expression={expression}
          size={mascotSize}
          interactive={false}
          showSpeechOnTap={false}
          showBubbleOnTap={false}
          soundEnabled={false}
          ignoreGlobalMood={true}
        />
      </div>

      {/* KuroTube Brand Headline Wordmark - smaller & symmetrically aligned */}
      {showWordmark && (
        <div className="flex items-center justify-center shrink-0">
          <img
            src="./KuroLogo.png"
            alt="KuroTube"
            loading="eager"
            decoding="sync"
            style={{
              height: `${wordmarkHeight}px`,
              width: 'auto',
            }}
            className="object-contain select-none pointer-events-none"
            onError={(e) => {
              const target = e.currentTarget;
              if (target.src.indexOf('aistudio') === -1) {
                target.src = '/KuroLogo.png';
                target.onerror = () => {
                  target.src = '/assets/aistudio/KuroLogo_c6e58e14.png';
                };
              }
            }}
          />
        </div>
      )}
    </div>
  );
});
KuroLogo.displayName = 'KuroLogo';
