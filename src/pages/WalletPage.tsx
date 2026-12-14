import React, { useState, useMemo, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Award, Check, X } from 'lucide-react';
import { CoinIcon } from '../components/icons/KuroIcons';
import { Modal } from '../components/common/Overlays';
import { useAppStore } from '../store/useAppStore';
import { useGamificationStore } from '../store/useGamificationStore';
import { getIntlLocale, getTranslation, tx } from '../i18n';
import { authService } from '../services';
import {
  getLevelConfig,
  getLocalizedMissionMeta,
  getLocalizedShopItemMeta,
} from '../services/gamificationCatalog';
import { useDebounce } from '../hooks/useDebounce';
import { useWindowedItems } from '../components/common/WindowedList';
import { CoinExpLedgerDoc } from '../types';
import { AnimatedTabContent } from '../components/common/MotionPrimitives';
import { useAppReducedMotion } from '../config/transitions';

interface AnimatedCounterProps {
  value: number;
  duration?: number;
  decimals?: number;
  className?: string;
  prefix?: string;
  suffix?: string;
}

const formatCounterNumber = (
  val: number,
  decimals: number,
  prefix: string,
  suffix: string,
  locale: string
) =>
  `${prefix}${val.toLocaleString(locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })}${suffix}`;

export const AnimatedCounter: React.FC<AnimatedCounterProps> = React.memo(({
  value,
  duration = 700,
  decimals = 0,
  className = '',
  prefix = '',
  suffix = '',
}) => {
  const language = useAppStore((s) => s.language);
  const locale = getIntlLocale(language);
  const spanRef = useRef<HTMLSpanElement | null>(null);
  const prevValueRef = useRef<number>(value);
  const animFrameRef = useRef<number | null>(null);
  const reducedMotion = useAppReducedMotion();

  useEffect(() => {
    const startVal = prevValueRef.current;
    const endVal = Number.isFinite(value) ? value : 0;
    prevValueRef.current = endVal;

    if (spanRef.current && (startVal === endVal || reducedMotion)) {
      spanRef.current.textContent = formatCounterNumber(endVal, decimals, prefix, suffix, locale);
      return;
    }

    const startTime = performance.now();
    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      const current = startVal + (endVal - startVal) * ease;

      if (spanRef.current) {
        spanRef.current.textContent = formatCounterNumber(current, decimals, prefix, suffix, locale);
      }

      if (progress < 1) {
        animFrameRef.current = requestAnimationFrame(animate);
      } else {
        if (spanRef.current) {
          spanRef.current.textContent = formatCounterNumber(endVal, decimals, prefix, suffix, locale);
        }
        animFrameRef.current = null;
      }
    };

    animFrameRef.current = requestAnimationFrame(animate);
    return () => {
      if (animFrameRef.current !== null) {
        cancelAnimationFrame(animFrameRef.current);
        animFrameRef.current = null;
      }
    };
  }, [value, duration, decimals, prefix, suffix, reducedMotion, locale]);

  return (
    <span ref={spanRef} className={`inline-block tabular-nums ${className}`}>
      {formatCounterNumber(Number.isFinite(value) ? value : 0, decimals, prefix, suffix, locale)}
    </span>
  );
});

export const WalletPage: React.FC = React.memo(() => {
  const navigate = useNavigate();
  const language = useAppStore((s) => s.language);
  const t = useMemo(() => getTranslation(language), [language]);

  const currentUser = authService.getCurrentUser();
  const { profile, ledger, missions, shopItems, refresh } = useGamificationStore();

  const missionByTitleEn = useMemo(
    () => new Map(missions.map((m) => [m.title, m])),
    [missions]
  );
  const shopItemByNameEn = useMemo(
    () => new Map(shopItems.map((it) => [it.name, it])),
    [shopItems]
  );

  const getLocalizedLedgerTitle = (entry: CoinExpLedgerDoc): string => {
    if (entry.action === 'daily_checkin') {
      const m = entry.title.match(/Day\s+(\d+)/i);
      const dayNum = m?.[1] || '';
      return dayNum
        ? `${tx(language, 'Daily Check-In', 'Check-In Harian')} • ${dayNum}`
        : tx(language, 'Daily Check-In', 'Check-In Harian');
    }
    if (entry.action === 'mission_claim' && entry.title.startsWith('Mission Claimed: ')) {
      const rawTitle = entry.title.slice('Mission Claimed: '.length);
      const matched = missionByTitleEn.get(rawTitle);
      const locTitle = matched ? getLocalizedMissionMeta(matched, language).title : rawTitle;
      return `${tx(language, 'Claimed', 'Diklaim')}: ${locTitle}`;
    }
    if (entry.action === 'shop_purchase' && entry.title.startsWith('Purchased: ')) {
      const rawName = entry.title.slice('Purchased: '.length);
      const matched = shopItemByNameEn.get(rawName);
      return matched ? getLocalizedShopItemMeta(matched, language).name : rawName;
    }
    if (entry.action === 'use_consumable' && entry.title.startsWith('Activated: ')) {
      const rawName = entry.title.slice('Activated: '.length);
      const matched = shopItemByNameEn.get(rawName);
      return matched ? getLocalizedShopItemMeta(matched, language).name : rawName;
    }
    if (entry.action === 'comment') return tx(language, 'Post Comment', 'Kirim Komentar');
    if (entry.action === 'upload') return tx(language, 'Upload Video', 'Unggah Video');
    if (entry.action === 'follow_channel') return tx(language, 'Follow Channel', 'Ikuti Kanal');
    if (entry.action === 'share_video') return tx(language, 'Share Video', 'Bagikan Video');
    if (entry.action === 'watch_video' || entry.action === 'watch_minute') {
      return tx(language, 'Watch Videos', 'Tonton Video');
    }
    return entry.title;
  };

  useEffect(() => {
    refresh();
  }, [refresh]);

  const [selectedMonthKey, setSelectedMonthKey] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<'all' | 'income' | 'expenditure'>('all');
  const [viewMode, setViewMode] = useState<'list' | 'table'>('list');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const debouncedSearch = useDebounce(searchQuery, 150);
  const [selectedEntry, setSelectedEntry] = useState<CoinExpLedgerDoc | null>(null);

  const monthOptions = useMemo(() => {
    const keys = new Set<string>();
    for (const entry of ledger) {
      if (entry.createdAt) keys.add(entry.createdAt.slice(0, 7));
    }
    return ['all', ...Array.from(keys).sort((a, b) => b.localeCompare(a))];
  }, [ledger]);

  const filteredLedger = useMemo(() => {
    const q = debouncedSearch.trim().toLowerCase();
    return ledger.filter((entry) => {
      if (selectedMonthKey !== 'all' && !entry.createdAt.startsWith(selectedMonthKey)) {
        return false;
      }
      const isIncome = entry.coinDelta >= 0;
      if (typeFilter === 'income' && !isIncome) return false;
      if (typeFilter === 'expenditure' && isIncome) return false;
      if (q) {
        const text = `${entry.title} ${entry.titleId} ${entry.action} ${entry.note || ''}`.toLowerCase();
        if (!text.includes(q)) return false;
      }
      return true;
    });
  }, [ledger, selectedMonthKey, typeFilter, debouncedSearch]);

  const { visibleItems, hasMore, sentinelRef } = useWindowedItems(filteredLedger, 15, 15);

  const { periodCoinsIn, periodCoinsOut, periodExpIn } = useMemo(() => {
    let coinsIn = 0;
    let coinsOut = 0;
    let expIn = 0;
    for (const entry of filteredLedger) {
      if (entry.coinDelta >= 0) coinsIn += entry.coinDelta;
      else coinsOut += Math.abs(entry.coinDelta);
      if (entry.expDelta > 0) expIn += entry.expDelta;
    }
    return { periodCoinsIn: coinsIn, periodCoinsOut: coinsOut, periodExpIn: expIn };
  }, [filteredLedger]);

  const levelCfg = getLevelConfig(profile?.level ?? 0);

  return (
    <div className="w-full min-w-0 bg-[#00040C] text-slate-100 font-['KuroFont',sans-serif] pb-4 select-none overflow-x-hidden">
      <main className="w-full min-w-0 max-w-lg mx-auto px-3 pt-4 space-y-4">
        {/* Virtual Coin Balance Hero Card */}
        <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#2596be] via-[#1d82a6] to-[#0284c7] p-5 sm:p-6 text-white shadow-xl shadow-[#0284c7]/25 border border-[#38bdf8]/30">
          <div className="absolute right-4 top-4 opacity-20 pointer-events-none">
            <CoinIcon size={92} />
          </div>

          <div className="relative z-10 flex items-center gap-2 flex-wrap">
            <span className="text-xs sm:text-sm text-cyan-50 font-semibold tracking-wide">
              {t.kuroCoin.totalCoins}
            </span>
          </div>

          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 mt-3">
            <div>
              <div className="flex items-baseline gap-1.5">
                <AnimatedCounter
                  value={profile?.virtualCoins ?? 0}
                  decimals={0}
                  className="text-3xl sm:text-4xl font-black tracking-tight text-white drop-shadow-md"
                />
                <span className="text-xs sm:text-sm text-cyan-100 font-semibold ml-1">
                  KuroCoin Virtual
                </span>
              </div>
              <div className="text-xs text-cyan-100/90 font-medium mt-0.5">
                {profile?.exp ?? 0} EXP • {tx(language, "Daily Coin Cap", "Batas Koin Harian")}: {profile?.dailyCaps.dailyCoins ?? 0}/{levelCfg.dailyCoinCap}
              </div>
            </div>

            <div className="flex items-center gap-2 pt-1 sm:pt-0">
              <button
                type="button"
                data-sfx="navigation"
                onClick={() => navigate('/rewards')}
                data-testid="wallet_goto_rewards"
                className="kuro-press min-h-[42px] px-4 py-2 rounded-full text-xs font-extrabold bg-[#050811] text-[#38bdf8] hover:brightness-110 shadow-lg transition-opacity duration-150 flex items-center gap-1.5 cursor-pointer"
              >
                <Award className="w-3.5 h-3.5" />
                <span>{t.kuroCoin.buyCoins}</span>
              </button>
            </div>
          </div>

          <div className="h-[1px] bg-white/20 my-4" />

          <div className="relative z-10 grid grid-cols-2 gap-4">
            <div>
              <div className="text-[11px] text-cyan-100 font-normal">
                {t.kuroCoin.withdrawableBalance}
              </div>
              <div className="text-base sm:text-lg font-bold text-white mt-0.5">
                <AnimatedCounter value={profile?.lifetimeCoinsEarned ?? 0} decimals={0} /> {tx(language, 'Coins', 'Koin')}
              </div>
            </div>
            <div>
              <div className="text-[11px] text-cyan-100 font-normal">
                {t.kuroCoin.balanceUnderReview}
              </div>
              <div className="text-base sm:text-lg font-bold text-white mt-0.5">
                <AnimatedCounter value={profile?.lifetimeCoinsSpent ?? 0} decimals={0} /> {tx(language, 'Coins', 'Koin')}
              </div>
            </div>
          </div>
        </div>

        {!currentUser && (
          <div className="p-4 rounded-2xl bg-[#141824] border border-[#242e44] flex items-center justify-between gap-3 text-xs">
            <span className="text-slate-300">
              {tx(language, "Sign in to track your Virtual Coin & EXP balance.", "Masuk ke akun Anda untuk mencatat saldo Koin Virtual & EXP di database.")}
            </span>
            <button
              type="button"
              data-sfx="navigation"
              onClick={() => navigate('/login')}
              className="px-3.5 py-2 rounded-xl bg-[#2596be] text-white font-bold shrink-0 cursor-pointer"
            >
              {tx(language, "Sign In", "Masuk")}
            </button>
          </div>
        )}

        {/* Ledger Section */}
        <div className="rounded-2xl sm:rounded-3xl bg-[#141824] border border-[#242e44]/80 p-4 sm:p-5 shadow-md">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#242e44]/60">
            <div>
              <h2 className="text-sm font-black text-white">{t.kuroCoin.monthlyDetails}</h2>
              <p className="text-[11px] text-slate-400">
                {filteredLedger.length} {tx(language, "verified ledger entries", "catatan mutasi terverifikasi")}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <div className="relative p-1 rounded-xl bg-[#0e121a] border border-[#242e44] grid grid-cols-2 overflow-hidden">
                <div
                  aria-hidden="true"
                  style={{ transform: `translate3d(${(viewMode === 'table' ? 1 : 0) * 100}%, 0, 0)` }}
                  className="pointer-events-none absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-lg bg-[#2596be] transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]"
                />
                <button
                  type="button"
                  data-sfx="regular"
                  onClick={() => setViewMode('list')}
                  className={`relative z-10 px-2.5 py-1 rounded-lg text-xs font-bold transition-colors duration-150 kuro-press cursor-pointer ${
                    viewMode === 'list' ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {tx(language, "List", "Daftar")}
                </button>
                <button
                  type="button"
                  data-sfx="regular"
                  onClick={() => setViewMode('table')}
                  className={`relative z-10 px-2.5 py-1 rounded-lg text-xs font-bold transition-colors duration-150 kuro-press cursor-pointer ${
                    viewMode === 'table' ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {tx(language, "Table", "Tabel")}
                </button>
              </div>

              <select
                value={selectedMonthKey}
                onChange={(e) => setSelectedMonthKey(e.target.value)}
                aria-label={tx(language, "Filter month", "Pilih periode bulan")}
                className="text-xs px-2.5 py-1.5 rounded-xl bg-[#0e121a] border border-[#242e44] text-slate-200 outline-none"
              >
                {monthOptions.map((mk) => (
                  <option key={mk} value={mk}>
                    {mk === 'all' ? t.kuroCoin.viewAllMonths : mk}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-3">
            <div className="p-2.5 rounded-xl bg-[#0e121a] border border-[#242e44]">
              <span className="text-[10px] text-slate-400 font-bold uppercase block">
                {t.kuroCoin.income}
              </span>
              <span className="font-black text-sm text-[#38bdf8]">+{periodCoinsIn} {tx(language, 'Coins', 'Koin')}</span>
            </div>
            <div className="p-2.5 rounded-xl bg-[#0e121a] border border-[#242e44]">
              <span className="text-[10px] text-slate-400 font-bold uppercase block">
                {t.kuroCoin.expenditure}
              </span>
              <span className="font-black text-sm text-rose-400">-{periodCoinsOut} {tx(language, 'Coins', 'Koin')}</span>
            </div>
            <div className="p-2.5 rounded-xl bg-[#0e121a] border border-[#242e44]">
              <span className="text-[10px] text-slate-400 font-bold uppercase block">EXP</span>
              <span className="font-black text-sm text-emerald-400">+{periodExpIn} EXP</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mt-4 pt-3 border-t border-[#242e44]/40">
            <div className="relative p-1 rounded-xl bg-[#0e121a] border border-[#242e44] grid grid-cols-3 overflow-hidden shrink-0">
              <div
                aria-hidden="true"
                style={{
                  transform: `translate3d(${
                    (['all', 'income', 'expenditure'].indexOf(typeFilter)) * 100
                  }%, 0, 0)`,
                }}
                className="pointer-events-none absolute top-1 bottom-1 left-1 w-[calc(33.333%-3px)] rounded-lg bg-[#2596be] transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]"
              />
              {[
                { id: 'all' as const, label: tx(language, "All", "Semua") },
                { id: 'income' as const, label: t.kuroCoin.income },
                { id: 'expenditure' as const, label: t.kuroCoin.expenditure },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  data-sfx="regular"
                  onClick={() => setTypeFilter(tab.id)}
                  className={`relative z-10 px-3 py-1 rounded-lg text-xs font-semibold transition-colors duration-150 kuro-press cursor-pointer whitespace-nowrap text-center ${
                    typeFilter === tab.id ? 'text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="relative w-full min-w-0">
              <input
                type="text"
                placeholder={tx(language, "Search ledger...", "Cari mutasi koin / EXP...")}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#0e121a] border border-[#242e44] focus:border-[#38bdf8] rounded-xl pl-3 pr-8 py-1.5 text-xs text-white placeholder:text-slate-500 outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  data-sfx="cancel"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-2 text-slate-400 hover:text-white"
                  aria-label={tx(language, "Clear search", "Hapus pencarian")}
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          <AnimatedTabContent
            tabKey={`${viewMode}_${typeFilter}_${selectedMonthKey}`}
            direction={viewMode === 'table' ? 1 : -1}
          >
          {filteredLedger.length === 0 ? (
            <div className="py-12 text-center text-xs text-slate-400">
              {t.kuroCoin.noRecords}
            </div>
          ) : viewMode === 'table' ? (
            <div className="mt-4 overflow-x-auto no-scrollbar rounded-2xl border border-[#242e44]">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-[#0e121a] text-slate-400 border-b border-[#242e44] uppercase font-bold text-[10px]">
                    <th className="py-2.5 px-3">{tx(language, "Date", "Waktu")}</th>
                    <th className="py-2.5 px-3">{tx(language, "Activity", "Aktivitas")}</th>
                    <th className="py-2.5 px-3 text-right">{tx(language, 'Coins', 'Koin')}</th>
                    <th className="py-2.5 px-3 text-right">EXP</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#242e44]/60">
                  {visibleItems.map((entry) => (
                    <tr
                      key={entry.id}
                      data-sfx="regular"
                      onClick={() => setSelectedEntry(entry)}
                      className="hover:bg-[#1a2133] cursor-pointer"
                    >
                      <td className="py-2.5 px-3 font-mono text-[11px] text-slate-400 whitespace-nowrap">
                        {entry.createdAt.slice(0, 16).replace('T', ' ')}
                      </td>
                      <td className="py-2.5 px-3 font-semibold text-white">
                        {getLocalizedLedgerTitle(entry)}
                      </td>
                      <td
                        className={`py-2.5 px-3 text-right font-black whitespace-nowrap ${
                          entry.coinDelta >= 0 ? 'text-[#38bdf8]' : 'text-rose-400'
                        }`}
                      >
                        {entry.coinDelta >= 0 ? `+${entry.coinDelta}` : entry.coinDelta}
                      </td>
                      <td className="py-2.5 px-3 text-right font-bold text-emerald-400 whitespace-nowrap">
                        {entry.expDelta > 0 ? `+${entry.expDelta}` : '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="mt-4 space-y-2">
              {visibleItems.map((entry) => {
                const isCredit = entry.coinDelta >= 0;
                return (
                  <button
                    key={entry.id}
                    type="button"
                    data-sfx="regular"
                    onClick={() => setSelectedEntry(entry)}
                    className="w-full text-left p-3.5 rounded-2xl bg-[#0e121a]/90 hover:bg-[#1a2133] border border-[#242e44]/70 flex items-center justify-between gap-3 cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="text-xs sm:text-sm font-bold text-white truncate">
                        {getLocalizedLedgerTitle(entry)}
                      </div>
                      <div className="text-[11px] text-slate-400 mt-0.5 flex items-center gap-2">
                        <span className="font-mono">{entry.createdAt.slice(0, 16).replace('T', ' ')}</span>
                        <span className="uppercase text-[10px] font-bold text-slate-500">{entry.action}</span>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <div className={`text-xs sm:text-sm font-black ${isCredit ? 'text-[#38bdf8]' : 'text-rose-400'}`}>
                        {entry.coinDelta !== 0
                          ? `${isCredit ? '+' : ''}${entry.coinDelta} ${tx(language, 'Coins', 'Koin')}`
                          : `0 ${tx(language, 'Coins', 'Koin')}`}
                      </div>
                      {entry.expDelta > 0 && (
                        <div className="text-[10px] font-bold text-emerald-400">+{entry.expDelta} EXP</div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
          </AnimatedTabContent>
          {hasMore && <div ref={sentinelRef} className="h-4 w-full" aria-hidden="true" />}
        </div>
      </main>

      <Modal
        isOpen={selectedEntry !== null}
        onClose={() => setSelectedEntry(null)}
        title={<span className="text-base font-bold text-white">{tx(language, "Ledger Entry Details", "Detail Mutasi Virtual")}</span>}
      >
        {selectedEntry && (
          <div className="space-y-3 text-xs sm:text-sm text-slate-300">
            <div className="p-4 rounded-2xl bg-[#0e121a] border border-[#242e44] text-center">
              <div className={`text-2xl font-black ${selectedEntry.coinDelta >= 0 ? 'text-[#38bdf8]' : 'text-rose-400'}`}>
                {selectedEntry.coinDelta >= 0 ? `+${selectedEntry.coinDelta}` : selectedEntry.coinDelta} KuroCoin Virtual
              </div>
              {selectedEntry.expDelta > 0 && (
                <div className="text-sm font-bold text-emerald-400 mt-1">+{selectedEntry.expDelta} EXP</div>
              )}
              <div className="mt-2 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 text-[10px] font-bold">
                <Check className="w-3 h-3" />
                <span>{tx(language, "Server Verified", "Tervalidasi Server")}</span>
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-[#141824] border border-[#242e44] space-y-1.5 text-xs">
              <div className="flex justify-between gap-2">
                <span className="text-slate-400">{tx(language, "Title", "Aktivitas")}:</span>
                <span className="font-bold text-white text-right">
                  {getLocalizedLedgerTitle(selectedEntry)}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-400">{tx(language, "Timestamp", "Waktu")}:</span>
                <span className="font-mono text-white">{selectedEntry.createdAt.slice(0, 19).replace('T', ' ')}</span>
              </div>
              {selectedEntry.note && (
                <div className="pt-1.5 border-t border-[#242e44] text-slate-400">{selectedEntry.note}</div>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
});

export default WalletPage;
