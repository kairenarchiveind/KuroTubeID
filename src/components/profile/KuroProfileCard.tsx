import React from 'react';
import { AuthUser } from '../../services';
import { useGamificationStore } from '../../store/useGamificationStore';
import { useAppStore } from '../../store/useAppStore';
import {
  getLevelConfig,
  getLocalizedAchievementMeta,
  getLocalizedLevelMeta,
} from '../../services/gamificationCatalog';
import { getAvatarFrameVisual, getProfileThemeVisual } from '../../services/shopCosmeticStyles';
import { BadgeIcon } from '../gamification/BadgeIcon';
import { FrameCraftOverlaySvg } from '../gamification/CosmeticVisualPrimitives';
import { getLocaleCatalogs, normalizeLanguage, tx, txf } from '../../i18n';

interface KuroProfileCardProps {
  currentUser: AuthUser | null;
  onNavigateChannel: () => void;
}

const KuroProfileCardInner: React.FC<KuroProfileCardProps> = ({
  currentUser,
  onNavigateChannel,
}) => {
  const language = useAppStore((s) => s.language);

  const profile = useGamificationStore((s) => s.profile);
  const achievements = useGamificationStore((s) => s.achievements);

  const displayName = currentUser?.displayName || 'Hoshino Atelier';
  const handle = currentUser ? `@${currentUser.username}` : '@hoshino.atelier';
  const avatarUrl = currentUser?.avatarUrl || './thumbnails/avatar_crest.jpg';

  const level = profile?.level ?? 0;
  const exp = profile?.exp ?? 0;
  const currentCfg = getLevelConfig(level);
  const nextCfg = level < 6 ? getLevelConfig(level + 1) : null;
  const expPct = nextCfg
    ? Math.min(100, Math.max(0, Math.round(((exp - currentCfg.minExp) / Math.max(1, nextCfg.minExp - currentCfg.minExp)) * 100)))
    : 100;

  const frameVisual = profile?.equippedFrameId ? getAvatarFrameVisual(profile.equippedFrameId) : null;
  const themeVisual = profile?.equippedThemeId ? getProfileThemeVisual(profile.equippedThemeId) : null;

  const showcasedBadges = (profile?.showcasedBadgeIds || [])
    .slice(0, 3)
    .map((id) => achievements.find((a) => a.id === id))
    .filter((b): b is NonNullable<typeof b> => Boolean(b));

  return (
    <div className="relative w-full my-3">
      <div
        style={
          themeVisual
            ? { backgroundImage: themeVisual.borderGradientCss, boxShadow: `0 0 25px ${themeVisual.accentHex}24` }
            : undefined
        }
        className="relative p-[1.5px] rounded-3xl bg-gradient-to-r from-cyan-500/50 via-purple-500/40 to-pink-500/50 shadow-[0_0_25px_rgba(0,229,255,0.12)]"
      >
        <div
          style={themeVisual ? { backgroundImage: themeVisual.cardBgCss } : undefined}
          className="relative rounded-[22px] bg-gradient-to-b from-[#0b101e] via-[#070b14] to-[#04060c] p-4 sm:p-5"
        >
          {/* Profile Identity & Avatar Frame */}
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="relative shrink-0">
              <div
                style={
                  frameVisual
                    ? { backgroundImage: frameVisual.gradientCss, boxShadow: `0 0 14px ${frameVisual.glowColor}` }
                    : undefined
                }
                className="w-18 h-18 sm:w-20 sm:h-20 rounded-2xl p-[2.5px] bg-gradient-to-tr from-cyan-400 via-sky-500 to-pink-500 shadow-lg shadow-cyan-500/20"
              >
                <img
                  src={avatarUrl}
                  alt={displayName}
                  loading="eager"
                  decoding="sync"
                  className="w-full h-full object-cover rounded-[13px] block"
                />
              </div>
              {frameVisual && (
                <div className="absolute -inset-1.5 pointer-events-none z-10">
                  <FrameCraftOverlaySvg frameStyle={frameVisual} />
                </div>
              )}
            </div>

            <div className="flex-1 min-w-0">
              <h1 className="text-2xl font-black text-white leading-tight truncate tracking-tight">
                {displayName}
              </h1>

              <div className="flex items-center gap-2 mt-1 flex-wrap">
                <span className="text-xs font-semibold text-cyan-400 font-mono">
                  {handle}
                </span>
                {themeVisual && (
                  <span
                    className="px-1.5 py-0.5 rounded text-[9px] font-black uppercase border"
                    style={{
                      color: themeVisual.accentHex,
                      borderColor: `${themeVisual.accentHex}55`,
                      backgroundColor: `${themeVisual.accentHex}18`,
                    }}
                  >
                    {(getLocaleCatalogs(normalizeLanguage(language)).themeBiomes as Record<string, { name: string; region: string }>)?.[themeVisual.biomeSlug]?.name || themeVisual.biomeSlug}
                  </span>
                )}
              </div>

              {showcasedBadges.length > 0 && (
                <div className="flex items-center gap-1.5 mt-2">
                  {showcasedBadges.map((b) => (
                    <div key={b.id} title={getLocalizedAchievementMeta(b, language).title}>
                      <BadgeIcon iconKey={b.iconKey} rarity={b.rarity} unlocked size={13} className="!rounded-lg" />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Level Tier Strip */}
          <div className="mt-4 px-3 py-2.5 rounded-xl bg-[#0e1424]/80 border border-[#1a253c] flex items-center justify-between gap-2">
            <span className="text-[11px] text-slate-400 font-medium">
              {tx(language, "Level Tier", "Peringkat Level")}
            </span>
            <span className="text-xs font-black text-amber-300 truncate">
              {getLocalizedLevelMeta(currentCfg, language).name}
            </span>
          </div>

          {/* Real EXP Progress Line */}
          <div className="mt-3.5">
            <div className="flex justify-between items-center text-[10px] text-slate-400 mb-1 font-medium">
              <span>{txf(language, "levelExp", "EXP Level {level}", { level })}</span>
              <span className="text-cyan-400 font-bold tabular-nums">
                {nextCfg ? `${exp} / ${nextCfg.minExp} EXP (${expPct}%)` : `${exp} EXP (MAX)`}
              </span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-[#12192c] p-[1px]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-pink-500 shadow-[0_0_8px_rgba(0,229,255,0.6)] origin-left transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ width: `${Math.max(0, Math.min(100, expPct))}%` }}
              />
            </div>
          </div>

          {/* Action Dock */}
          <div className="mt-4 pt-3.5 border-t border-[#182338]/80">
            <button
              type="button"
              data-sfx="navigation"
              onClick={onNavigateChannel}
              className="kuro-press w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 text-white font-black text-xs shadow-lg shadow-cyan-500/20 flex items-center justify-center gap-1 cursor-pointer transition-opacity duration-150 hover:opacity-95"
            >
              <span className="truncate">{tx(language, "Channel", "Kanal")}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export const KuroProfileCard = React.memo(KuroProfileCardInner);
