import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { Language } from '../../types';
import {
  DURATION_PAGE,
  DURATION_REDUCED,
  EASE_ENTER,
  EASE_EXIT,
  applyEphemeralCompositorHint,
  clearEphemeralCompositorHint,
} from '../../config/transitions';
import { AudienceIcon, FlagBadge } from './AudienceIcons';
import { AudienceCardData, AudienceMetricRow } from './audienceAnalyticsData';
import { soundManager } from '../../services/soundManager';
import { tx } from '../../i18n';

interface AudienceCategoryDetailModalProps {
  card: AudienceCardData | null;
  totalCards?: number;
  currentIndex?: number;
  lang: Language;
  prefersReducedMotion: boolean;
  onClose: () => void;
  onStepCategory?: (nextIndex: number) => void;
}

export const AudienceCategoryDetailModal: React.FC<AudienceCategoryDetailModalProps> =
  React.memo(
    ({
      card,
      lang,
      prefersReducedMotion,
      onClose,
    }) => {
      const [barsReady, setBarsReady] = useState(false);
      const [focusedRowId, setFocusedRowId] = useState<string | null>(null);
      const overlayRef = useRef<HTMLDivElement | null>(null);

      useEffect(() => {
        if (!card) {
          setBarsReady(false);
          return;
        }
        const peak = card.rows.find((r) => r.isPeak) ?? card.rows[0];
        setFocusedRowId(peak ? peak.id : null);

        if (prefersReducedMotion) {
          setBarsReady(true);
          return;
        }

        setBarsReady(false);
        let raf2 = 0;
        const raf1 = requestAnimationFrame(() => {
          raf2 = requestAnimationFrame(() => {
            setBarsReady(true);
          });
        });
        return () => {
          cancelAnimationFrame(raf1);
          if (raf2) cancelAnimationFrame(raf2);
        };
      }, [card?.id, prefersReducedMotion]);

      useEffect(() => {
        if (!card) return;
        const onKeyDown = (e: KeyboardEvent) => {
          if (e.key === 'Escape') {
            e.preventDefault();
            e.stopPropagation();
            e.stopImmediatePropagation();
            soundManager.playCancel();
            onClose();
          }
        };
        window.addEventListener('keydown', onKeyDown, true);
        return () => window.removeEventListener('keydown', onKeyDown, true);
      }, [card, onClose]);

      const formatValue = (row: AudienceMetricRow, currentCard: AudienceCardData) => {
        if (currentCard.metricMode === 'activity_index') {
          return row.displayValue ?? `${row.value} idx`;
        }
        return `${row.value.toFixed(1)}%`;
      };

      const renderMetricRow = (
        row: AudienceMetricRow,
        index: number,
        currentCard: AudienceCardData,
        highlightId?: string | null
      ) => {
        const targetWidth = Math.max(2, Math.min(100, row.value));
        const isHighlighted =
          currentCard.visualType !== 'bars' && highlightId === row.id;
        const isGeo = currentCard.id === 'geography';
        const showFlags = Boolean(currentCard.showFlags);

        return (
          <div
            key={row.id}
            className={`space-y-1.5 rounded-xl px-3 py-2.5 border transition-colors ${
              isHighlighted
                ? 'bg-[#101c34] border-[#2d4878]'
                : 'bg-[#090f1e] border-[#162139]'
            }`}
          >
            <div className="flex items-center justify-between gap-2.5 text-xs">
              <div className="flex items-center gap-2.5 min-w-0">
                {!isGeo && (
                  <span
                    className="w-7 h-7 rounded-lg border flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor: `${row.color}18`,
                      borderColor: `${row.color}36`,
                    }}
                  >
                    <AudienceIcon
                      iconKey={row.iconKey}
                      color={row.color}
                      label={row.label}
                      size={17}
                    />
                  </span>
                )}

                {showFlags && (
                  <FlagBadge
                    countryCode={row.flagCode}
                    label={row.label}
                    size={isGeo ? 'md' : 'sm'}
                  />
                )}

                <span className="font-bold text-slate-100 truncate">
                  {row.label}
                </span>

                {row.isPeak && (
                  <span
                    className="px-1.5 py-0.5 rounded text-[9px] font-black uppercase tracking-wide shrink-0"
                    style={{
                      backgroundColor: `${row.color}22`,
                      color: row.color,
                    }}
                  >
                    {tx(lang, "Peak", "Puncak")}
                  </span>
                )}
              </div>

              <span className="font-black text-white tabular-nums shrink-0">
                {formatValue(row, currentCard)}
              </span>
            </div>

            <div
              role="progressbar"
              aria-label={row.label}
              aria-valuenow={row.value}
              aria-valuemin={0}
              aria-valuemax={100}
              className="w-full h-2 rounded-full bg-[#131d33] overflow-hidden"
            >
              <div
                className="w-full h-full rounded-full origin-left"
                style={{
                  transform: `scaleX(${barsReady || prefersReducedMotion ? targetWidth / 100 : 0})`,
                  background: `linear-gradient(90deg, ${row.color}CC 0%, ${row.color} 100%)`,
                  transition: prefersReducedMotion
                    ? 'none'
                    : `transform 300ms cubic-bezier(0.22, 1, 0.36, 1) ${Math.min(
                        index * 32,
                        220
                      )}ms`,
                }}
              />
            </div>
          </div>
        );
      };

      const modalContent = (
        <AnimatePresence>
          {card && (
            <motion.div
              ref={overlayRef}
              key="audience-detail-fullscreen"
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 18 }}
              animate={{
                opacity: 1,
                x: 0,
                transition: {
                  duration: prefersReducedMotion ? DURATION_REDUCED : DURATION_PAGE,
                  ease: EASE_ENTER,
                },
              }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0, transition: { duration: DURATION_REDUCED, ease: EASE_EXIT } }
                  : { opacity: 0, x: 18, transition: { duration: 0.16, ease: EASE_EXIT } }
              }
              onAnimationStart={() => applyEphemeralCompositorHint(overlayRef.current)}
              onAnimationComplete={() => clearEphemeralCompositorHint(overlayRef.current)}
              onClick={(e) => e.stopPropagation()}
              className="fixed inset-0 z-[120] bg-[#050914] font-['KuroFont'] select-none flex flex-col overflow-hidden"
            >
              {/* Full-Screen Top Header with Back Button */}
              <div className="px-4 py-3 border-b border-[#162038] bg-[#070d1c] flex items-center justify-between gap-3 shrink-0">
                <div className="flex items-center gap-3 min-w-0">
                  <button
                    type="button"
                    data-sfx="cancel"
                    onClick={onClose}
                    aria-label={tx(lang, "Back to Your Audience", "Kembali ke Audiens Anda")}
                    className="kuro-press w-11 h-11 rounded-full bg-[#10182b] hover:bg-[#192542] border border-[#22304f] flex items-center justify-center text-slate-100 hover:text-white transition-colors cursor-pointer shrink-0"
                  >
                    <ArrowLeft className="w-5 h-5" strokeWidth={2.3} />
                  </button>

                  <div className="min-w-0">
                    <h2 className="text-base font-black text-white tracking-tight truncate">
                      {card.title}
                    </h2>
                    <p className="text-[11px] text-slate-400 truncate mt-0.5">
                      {card.subtitle}
                    </p>
                  </div>
                </div>

                {card.metricMode === 'activity_index' && (
                  <span className="hidden sm:inline-flex items-center px-2.5 py-1 rounded-full bg-[#121c33] border border-[#25375c] text-[10px] font-bold text-slate-300 shrink-0">
                    {tx(lang, "Activity Index (0–100)", "Indeks Aktivitas (0–100)")}
                  </span>
                )}
              </div>

              {/* Scrollable Full Category Breakdown */}
              <div className="flex-1 overflow-y-auto no-scrollbar px-3 py-4">
                <div className="w-full min-w-0 max-w-lg mx-auto space-y-4">
                  {/* Interactive Visualizations (Cards 09, 10, 13) */}
                  {(() => {
                    const maxVal = Math.max(...card.rows.map((r) => r.value), 1);
                    const focusedRow =
                      card.rows.find((r) => r.id === focusedRowId) ??
                      card.rows.find((r) => r.isPeak) ??
                      card.rows[0];

                    if (card.visualType === 'weekly_chart') {
                      return (
                        <div className="rounded-2xl bg-[#0b1120] border border-[#19243b] p-4 space-y-3">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-bold text-slate-300">
                              {tx(lang, "Weekly Activity Distribution", "Distribusi Aktivitas Mingguan")}
                            </span>
                            <span className="text-[10px] text-slate-400">
                              {tx(lang, "Index 0–100", "Indeks 0–100")}
                            </span>
                          </div>
                          <div className="flex items-end justify-between gap-2 h-28 pt-2">
                            {card.rows.map((row) => {
                              const pct = Math.max(
                                16,
                                Math.round((row.value / maxVal) * 100)
                              );
                              const isSelected = focusedRow?.id === row.id;
                              return (
                                <button
                                  key={row.id}
                                  type="button"
                                  data-sfx="regular"
                                  onClick={() => setFocusedRowId(row.id)}
                                  aria-label={`${row.label}: ${formatValue(row, card)}`}
                                  className="flex-1 h-full flex flex-col items-center justify-end gap-1.5 cursor-pointer group focus:outline-none"
                                >
                                  <div className="w-full flex-1 flex items-end justify-center overflow-hidden">
                                    <div
                                      className="w-full h-full max-w-[32px] rounded-t-lg relative origin-bottom"
                                      style={{
                                        transform: `scaleY(${
                                          barsReady || prefersReducedMotion
                                            ? pct / 100
                                            : 0.1
                                        })`,
                                        background: `linear-gradient(180deg, ${row.color}, ${row.color}88)`,
                                        opacity: isSelected || row.isPeak ? 1 : 0.72,
                                        boxShadow:
                                          isSelected || row.isPeak
                                            ? `0 0 12px ${row.color}44`
                                            : 'none',
                                        transition: prefersReducedMotion
                                          ? 'none'
                                          : 'transform 280ms cubic-bezier(0.22, 1, 0.36, 1), opacity 180ms ease',
                                      }}
                                    />
                                  </div>
                                  <span
                                    className={`text-[10px] font-bold ${
                                      isSelected ? 'text-white' : 'text-slate-400'
                                    }`}
                                  >
                                    {row.shortLabel ?? row.label.slice(0, 3)}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                          {focusedRow && (
                            <div className="flex items-center justify-between text-xs pt-2 border-t border-[#151f36]">
                              <span className="text-slate-400">
                                {tx(lang, "Selected", "Dipilih")}:{' '}
                                <strong className="text-white">{focusedRow.label}</strong>
                              </span>
                              <span
                                className="font-black tabular-nums"
                                style={{ color: focusedRow.color }}
                              >
                                {formatValue(focusedRow, card)}
                              </span>
                            </div>
                          )}
                        </div>
                      );
                    }

                    if (card.visualType === 'hourly_chart') {
                      return (
                        <div className="rounded-2xl bg-[#0b1120] border border-[#19243b] p-4 space-y-3">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-bold text-slate-300">
                              {tx(lang, "Hourly Viewing Density", "Kepadatan Jam Menonton")}
                            </span>
                            <span className="text-[10px] text-[#f47ca8] font-bold">
                              {card.peakBadge}
                            </span>
                          </div>
                          <div className="flex items-end justify-between gap-2.5 h-28 pt-3">
                            {card.rows.map((row) => {
                              const pct = Math.max(
                                12,
                                Math.round((row.value / maxVal) * 100)
                              );
                              const isSelected = focusedRow?.id === row.id;
                              return (
                                <button
                                  key={row.id}
                                  type="button"
                                  data-sfx="regular"
                                  onClick={() => setFocusedRowId(row.id)}
                                  aria-label={`${row.label}: ${formatValue(row, card)}`}
                                  className="flex-1 h-full flex flex-col items-center justify-end gap-1.5 cursor-pointer group focus:outline-none"
                                >
                                  <div className="w-full flex-1 flex items-end justify-center relative">
                                    {row.isPeak && (
                                      <span className="absolute -top-3 z-10 px-1.5 py-[1px] rounded bg-[#f47ca8]/20 border border-[#f47ca8]/50 text-[8px] font-black text-[#f47ca8] uppercase">
                                        {tx(lang, "Peak", "Puncak")}
                                      </span>
                                    )}
                                    <div className="w-full h-full flex items-end justify-center overflow-hidden">
                                      <div
                                        className="w-full h-full max-w-[36px] rounded-t-lg origin-bottom"
                                        style={{
                                          transform: `scaleY(${
                                            barsReady || prefersReducedMotion
                                              ? pct / 100
                                              : 0.1
                                          })`,
                                          background: row.isPeak
                                            ? `linear-gradient(180deg, ${row.color}, ${row.color}AA)`
                                            : `linear-gradient(180deg, ${row.color}CC, ${row.color}66)`,
                                          opacity: isSelected || row.isPeak ? 1 : 0.72,
                                          boxShadow: row.isPeak
                                            ? `0 0 14px ${row.color}55`
                                            : 'none',
                                          transition: prefersReducedMotion
                                            ? 'none'
                                            : 'transform 280ms cubic-bezier(0.22, 1, 0.36, 1), opacity 180ms ease',
                                        }}
                                      />
                                    </div>
                                  </div>
                                  <span
                                    className={`text-[10px] font-bold tabular-nums ${
                                      row.isPeak
                                        ? 'text-[#f47ca8]'
                                        : isSelected
                                        ? 'text-white'
                                        : 'text-slate-400'
                                    }`}
                                  >
                                    {row.shortLabel ?? row.label}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                          {focusedRow && (
                            <div className="flex items-center justify-between text-xs pt-2 border-t border-[#151f36]">
                              <span className="text-slate-400">
                                {tx(lang, "Window", "Rentang")}:{' '}
                                <strong className="text-white">{focusedRow.label}</strong>
                              </span>
                              <span
                                className="font-black tabular-nums"
                                style={{ color: focusedRow.color }}
                              >
                                {formatValue(focusedRow, card)}
                              </span>
                            </div>
                          )}
                        </div>
                      );
                    }

                    if (card.visualType === 'duration_chart') {
                      return (
                        <div className="rounded-2xl bg-[#0b1120] border border-[#19243b] p-4 space-y-2.5">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-bold text-slate-300">
                              {tx(lang, "Session Duration Distribution", "Distribusi Durasi Sesi")}
                            </span>
                            {focusedRow && (
                              <span className="font-bold text-white tabular-nums">
                                {focusedRow.label}:{' '}
                                <span style={{ color: focusedRow.color }}>
                                  {formatValue(focusedRow, card)}
                                </span>
                              </span>
                            )}
                          </div>
                          <div className="w-full h-4 rounded-full bg-[#121c30] p-0.5 flex items-center gap-0.5 overflow-hidden">
                            {card.rows.map((row) => {
                              const isSelected = focusedRow?.id === row.id;
                              return (
                                <button
                                  key={row.id}
                                  type="button"
                                  data-sfx="regular"
                                  onClick={() => setFocusedRowId(row.id)}
                                  aria-label={`${row.label}: ${formatValue(row, card)}`}
                                  style={{
                                    width: `${row.value}%`,
                                    backgroundColor: row.color,
                                    opacity: isSelected || row.isPeak ? 1 : 0.78,
                                  }}
                                  className="h-full first:rounded-l-full last:rounded-r-full transition-opacity cursor-pointer"
                                />
                              );
                            })}
                          </div>
                          <div className="flex items-center justify-between text-[10px] text-slate-400 tabular-nums">
                            {card.rows.map((row) => (
                              <button
                                key={row.id}
                                type="button"
                                data-sfx="regular"
                                onClick={() => setFocusedRowId(row.id)}
                                className={`cursor-pointer ${
                                  focusedRow?.id === row.id
                                    ? 'text-white font-black'
                                    : 'text-slate-400 hover:text-slate-200'
                                }`}
                              >
                                {row.shortLabel}
                              </button>
                            ))}
                          </div>
                        </div>
                      );
                    }

                    return null;
                  })()}

                  {/* Complete List of All Category Data Rows */}
                  <div className="space-y-2">
                    <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 px-1">
                      {tx(lang, "Complete Breakdown", "Rincian Lengkap")}
                    </h3>
                    <div className="space-y-2">
                      {card.rows.map((row, idx) =>
                        renderMetricRow(row, idx, card, focusedRowId)
                      )}
                    </div>
                  </div>

                  {/* Geography Expanded Countries Breakdown */}
                  {card.expandedRows && card.expandedRows.length > 0 && (
                    <div className="space-y-2 pt-2">
                      <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 px-1">
                        {tx(lang, "Additional Countries Breakdown", "Rincian Negara Lainnya")}
                      </h3>
                      <div className="space-y-2">
                        {card.expandedRows.map((row, idx) =>
                          renderMetricRow(
                            row,
                            card.rows.length + idx,
                            card,
                            focusedRowId
                          )
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      );

      return typeof document !== 'undefined'
        ? createPortal(modalContent, document.body)
        : null;
    }
  );
