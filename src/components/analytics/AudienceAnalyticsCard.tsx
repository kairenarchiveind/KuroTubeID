import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { Language } from '../../types';
import { AudienceIcon, FlagBadge } from './AudienceIcons';
import {
  AudienceCardData,
  AudienceMetricRow,
  getAudiencePreviewRows,
} from './audienceAnalyticsData';
import { tx, txf } from '../../i18n';

interface AudienceAnalyticsCardProps {
  card: AudienceCardData;
  isActive: boolean;
  lang: Language;
  prefersReducedMotion: boolean;
  carouselContainerRef: React.RefObject<HTMLDivElement | null>;
  onOpenDetail: (cardId: string) => void;
}

export const AudienceAnalyticsCard: React.FC<AudienceAnalyticsCardProps> = React.memo(
  ({
    card,
    isActive,
    lang,
    prefersReducedMotion,
    carouselContainerRef,
    onOpenDetail,
  }) => {
    const cardRef = useRef<HTMLButtonElement | null>(null);
    const [hasEnteredView, setHasEnteredView] = useState(prefersReducedMotion);

    // Observe card scrolling into view within the carousel container
    useEffect(() => {
      if (prefersReducedMotion) {
        setHasEnteredView(true);
        return;
      }

      let raf1 = 0;
      let raf2 = 0;
      const triggerEntrance = () => {
        raf1 = requestAnimationFrame(() => {
          raf2 = requestAnimationFrame(() => {
            setHasEnteredView(true);
          });
        });
      };

      const el = cardRef.current;
      const rootEl = carouselContainerRef.current;
      if (!el || typeof IntersectionObserver === 'undefined') {
        triggerEntrance();
        return () => {
          cancelAnimationFrame(raf1);
          cancelAnimationFrame(raf2);
        };
      }

      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              triggerEntrance();
              observer.disconnect();
              break;
            }
          }
        },
        {
          root: rootEl,
          threshold: 0.35,
        }
      );

      observer.observe(el);
      return () => {
        observer.disconnect();
        cancelAnimationFrame(raf1);
        cancelAnimationFrame(raf2);
      };
    }, [carouselContainerRef, prefersReducedMotion]);

    // Ensure active card also animates smoothly if navigated via dots/arrows/mount restore
    useEffect(() => {
      if (!isActive || hasEnteredView) return;
      if (prefersReducedMotion) {
        setHasEnteredView(true);
        return;
      }
      let raf1 = 0;
      let raf2 = 0;
      const timer = setTimeout(() => {
        raf1 = requestAnimationFrame(() => {
          raf2 = requestAnimationFrame(() => setHasEnteredView(true));
        });
      }, 60);
      return () => {
        clearTimeout(timer);
        cancelAnimationFrame(raf1);
        cancelAnimationFrame(raf2);
      };
    }, [isActive, hasEnteredView, prefersReducedMotion]);

    const hasInlineChart =
      card.visualType === 'weekly_chart' ||
      card.visualType === 'hourly_chart' ||
      card.visualType === 'duration_chart';
    const previewRows = useMemo(() => {
      const rows = getAudiencePreviewRows(card);
      return hasInlineChart ? rows.slice(0, 2) : rows;
    }, [card, hasInlineChart]);
    const totalCount = card.rows.length + (card.expandedRows?.length ?? 0);
    const hiddenCount = Math.max(0, totalCount - previewRows.length);

    const renderBarValue = (row: AudienceMetricRow) => {
      if (card.metricMode === 'activity_index') {
        return row.displayValue ?? `${row.value} idx`;
      }
      return `${row.value.toFixed(1)}%`;
    };

    const maxChartValue = Math.max(...card.rows.map((r) => r.value), 1);
    const isGeo = card.id === 'geography';
    const showFlags = Boolean(card.showFlags);

    return (
      <button
        ref={cardRef}
        type="button"
        data-sfx="regular"
        onClick={() => onOpenDetail(card.id)}
        aria-label={`${card.title} — ${
          tx(lang, "Open full breakdown", "Buka rincian lengkap")
        }`}
        className={`w-full min-w-full shrink-0 snap-start snap-always rounded-2xl border p-3.5 flex flex-col justify-between text-left transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] ${
          isActive
            ? 'bg-gradient-to-br from-[#0f192e] via-[#0a1120] to-[#070b15] border-[#294066] hover:border-[#38bdf8]/60 shadow-[0_12px_32px_rgba(0,0,0,0.45)]'
            : 'bg-gradient-to-br from-[#0c1324] via-[#090e1b] to-[#060912] border-[#1a253d] hover:border-[#2c436b]'
        }`}
      >
        {/* Top Header */}
        <div className="space-y-2.5 w-full">
          <div className="flex items-start justify-between gap-2.5">
            <div className="min-w-0 space-y-0.5">
              <div className="flex items-center gap-2 flex-wrap">
                <h4 className="text-sm font-black text-white leading-snug tracking-tight">
                  {card.title}
                </h4>
                {card.metricMode === 'activity_index' && (
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-[#151f36] border border-[#283a5e] text-[9px] font-bold text-slate-300">
                    {tx(lang, "Activity Index (0–100)", "Indeks Aktivitas (0–100)")}
                  </span>
                )}
              </div>
              <p className="text-[11px] text-slate-400 leading-snug line-clamp-1">
                {card.subtitle}
              </p>
            </div>

            {card.peakBadge && (
              <div className="px-2.5 py-1 rounded-full bg-[#f47ca8]/12 border border-[#f47ca8]/35 text-[#f47ca8] text-[10px] font-bold whitespace-nowrap shrink-0">
                {card.peakBadge}
              </div>
            )}
          </div>

          {/* Compact Preview Visualization for Weekly / Hourly / Duration */}
          {card.visualType === 'weekly_chart' && (
            <div className="rounded-xl bg-[#070b15] border border-[#172238] px-3 py-2">
              <div className="flex items-end justify-between gap-1.5 h-10">
                {card.rows.map((row) => {
                  const pct = Math.max(18, Math.round((row.value / maxChartValue) * 100));
                  return (
                    <div
                      key={row.id}
                      className="flex-1 h-full flex flex-col items-center justify-end gap-1"
                    >
                      <div className="w-full flex-1 flex items-end justify-center overflow-hidden">
                        <div
                          className="w-full h-full max-w-[22px] rounded-t-sm origin-bottom"
                          style={{
                            transform: `scaleY(${hasEnteredView ? pct / 100 : 0.08})`,
                            background: `linear-gradient(180deg, ${row.color}, ${row.color}88)`,
                            opacity: row.isPeak ? 1 : 0.72,
                            transition: prefersReducedMotion
                              ? 'none'
                              : 'transform 280ms cubic-bezier(0.22, 1, 0.36, 1)',
                          }}
                        />
                      </div>
                      <span
                        className={`text-[8px] font-bold leading-none ${
                          row.isPeak ? 'text-white' : 'text-slate-400'
                        }`}
                      >
                        {row.shortLabel ?? row.label.slice(0, 3)}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {card.visualType === 'hourly_chart' && (
            <div className="rounded-xl bg-[#070b15] border border-[#172238] px-3 py-2">
              <div className="flex items-end justify-between gap-2 h-10">
                {card.rows.map((row) => {
                  const pct = Math.max(14, Math.round((row.value / maxChartValue) * 100));
                  return (
                    <div
                      key={row.id}
                      className="flex-1 h-full flex flex-col items-center justify-end gap-1"
                    >
                      <div className="w-full flex-1 flex items-end justify-center overflow-hidden">
                        <div
                          className="w-full h-full max-w-[26px] rounded-t-sm origin-bottom"
                          style={{
                            transform: `scaleY(${hasEnteredView ? pct / 100 : 0.08})`,
                            background: row.isPeak
                              ? `linear-gradient(180deg, ${row.color}, ${row.color}AA)`
                              : `linear-gradient(180deg, ${row.color}CC, ${row.color}66)`,
                            opacity: row.isPeak ? 1 : 0.72,
                            boxShadow: row.isPeak ? `0 0 10px ${row.color}48` : 'none',
                            transition: prefersReducedMotion
                              ? 'none'
                              : 'transform 280ms cubic-bezier(0.22, 1, 0.36, 1)',
                          }}
                        />
                      </div>
                      <span
                        className={`text-[8px] font-bold tabular-nums leading-none ${
                          row.isPeak ? 'text-[#f47ca8]' : 'text-slate-400'
                        }`}
                      >
                        {row.shortLabel ?? row.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {card.visualType === 'duration_chart' && (
            <div className="rounded-xl bg-[#070b15] border border-[#172238] px-3 py-2.5 space-y-1.5">
              <div
                className="w-full h-2.5 rounded-full bg-[#121c30] p-0.5 flex items-center gap-0.5 overflow-hidden"
                aria-hidden="true"
              >
                {card.rows.map((row) => (
                  <div
                    key={row.id}
                    style={{
                      width: `${row.value}%`,
                      backgroundColor: row.color,
                      opacity: row.isPeak ? 1 : 0.78,
                    }}
                    className="h-full first:rounded-l-full last:rounded-r-full"
                  />
                ))}
              </div>
              <div className="flex items-center justify-between text-[8px] text-slate-400 tabular-nums">
                {card.rows.map((row) => (
                  <span
                    key={row.id}
                    className={row.isPeak ? 'text-white font-black' : ''}
                  >
                    {row.shortLabel}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Top 3 Preview Rows Only */}
          <div className="space-y-2 pt-0.5">
            {previewRows.map((row, idx) => {
              const targetWidth = Math.max(2, Math.min(100, row.value));

              return (
                <div key={row.id} className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2 min-w-0">
                      {!isGeo && (
                        <span
                          className="w-7 h-7 rounded-lg border flex items-center justify-center shrink-0"
                          style={{
                            backgroundColor: `${row.color}16`,
                            borderColor: `${row.color}33`,
                          }}
                        >
                          <AudienceIcon
                            iconKey={row.iconKey}
                            color={row.color}
                            label={row.label}
                            size={16}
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

                      <span className="font-semibold text-slate-100 truncate">
                        {row.label}
                      </span>

                      {row.isPeak && (
                        <span
                          className="px-1.5 py-0.5 rounded text-[8px] font-black uppercase tracking-wide shrink-0"
                          style={{
                            backgroundColor: `${row.color}20`,
                            color: row.color,
                          }}
                        >
                          {tx(lang, "Peak", "Puncak")}
                        </span>
                      )}
                    </div>

                    <span className="font-black text-white tabular-nums shrink-0">
                      {renderBarValue(row)}
                    </span>
                  </div>

                  {/* Multi-Color Animated Progress Bar */}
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
                        transform: `scaleX(${hasEnteredView ? targetWidth / 100 : 0})`,
                        background: `linear-gradient(90deg, ${row.color}CC 0%, ${row.color} 100%)`,
                        transition: prefersReducedMotion
                          ? 'none'
                          : `transform 300ms cubic-bezier(0.22, 1, 0.36, 1) ${
                              Math.min(idx * 35, 220)
                            }ms`,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Detail Navigation Affordance Footer */}
        <div className="pt-2.5 mt-3 border-t border-[#16223a] w-full flex items-center justify-between text-[11px] font-bold text-[#38bdf8]">
          <span>
            {hiddenCount > 0
              ? txf(lang, "viewAllDetails", "Lihat semua {totalCount} rincian", { totalCount })
              : tx(lang, "View category details", "Lihat detail kategori")}
          </span>
          <ChevronRight className="w-4 h-4 shrink-0" strokeWidth={2.3} />
        </div>
      </button>
    );
  }
);
