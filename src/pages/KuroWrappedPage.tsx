import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, CalendarHeart, ChevronDown, Download, Film, NotebookPen, Scissors, Share2, Sparkles } from 'lucide-react';
import {
  computeKuroWrappedRecap,
  KuroWrappedRecap,
  renderKuroWrappedCardBlob,
} from '../services/wellbeingService';
import { saveOrShareCapturedMedia } from '../utils/mediaCapture';
import { authService } from '../services';
import { useToastStore } from '../store/useToastStore';
import { TakoMascot } from '../components/mascot/TakoMascot';
import { useInitialListStaggerAllowed } from '../config/transitions';
import { AnimatedListItem } from '../components/common/MotionPrimitives';
import { useT } from '../i18n';

export const KuroWrappedPage: React.FC = () => {
  const navigate = useNavigate();
  const { language, t, tf } = useT();
  const addToast = useToastStore((s) => s.addToast);
  const currentUser = authService.getCurrentUser();

  const [year, setYear] = useState(new Date().getFullYear());
  const [yearMenuOpen, setYearMenuOpen] = useState(false);
  const [recap, setRecap] = useState<KuroWrappedRecap | null>(null);
  const [loading, setLoading] = useState(true);
  const [rendering, setRendering] = useState(false);
  const allowChannelsStagger = useInitialListStaggerAllowed(!loading && Boolean(recap?.topChannels?.length));

  useEffect(() => {
    setLoading(true);
    computeKuroWrappedRecap(year)
      .then((res) => setRecap(res))
      .finally(() => setLoading(false));
  }, [year]);

  const handleExportCard = async (mode: 'save' | 'share') => {
    if (!recap || rendering) return;
    setRendering(true);
    try {
      const blob = await renderKuroWrappedCardBlob(
        recap,
        currentUser?.displayName || currentUser?.username || t('KuroTube Viewer', 'Penonton KuroTube'),
        language
      );
      await saveOrShareCapturedMedia({
        blob,
        filename: `KuroWrapped-${recap.year}.png`,
        title: `KuroWrapped ${recap.year}`,
        mode,
      });
      addToast(
        mode === 'share'
          ? t('KuroWrapped card is ready to share!', 'Kartu KuroWrapped siap dibagikan!')
          : t('KuroWrapped card downloaded!', 'Kartu KuroWrapped diunduh!'),
        'success'
      );
    } catch (err: any) {
      addToast(err?.message || t('Failed to render KuroWrapped card.', 'Gagal merender kartu KuroWrapped.'), 'error');
    } finally {
      setRendering(false);
    }
  };

  return (
    <div
      data-testid="kurowrapped_page"
      className="w-full min-w-0 max-w-lg mx-auto px-3 py-4 pb-24 font-['KuroFont'] space-y-4 overflow-x-hidden"
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#242e44]">
        <div className="min-w-0 flex-1">
          <h1 className="text-lg font-extrabold text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#38bdf8] shrink-0" />
            <span>KuroWrapped {year}</span>
          </h1>
        </div>

        <div className="relative shrink-0">
          <button
            type="button"
            data-sfx="regular"
            onClick={() => setYearMenuOpen((p) => !p)}
            aria-label={t('Select KuroWrapped year', 'Pilih tahun KuroWrapped')}
            aria-expanded={yearMenuOpen}
            className="kuro-press min-h-[42px] px-3.5 rounded-full bg-gradient-to-r from-[#13223b] to-[#192c4a] hover:from-[#192d4d] hover:to-[#213a61] border border-[#38bdf8]/45 text-xs font-black text-white inline-flex items-center gap-2 shadow-[0_0_14px_rgba(56,189,248,0.16)] cursor-pointer transition-colors"
          >
            <Calendar className="w-3.5 h-3.5 text-[#38bdf8]" />
            <span className="tabular-nums">{year}</span>
            <ChevronDown className={`w-3.5 h-3.5 text-[#38bdf8] transition-transform duration-150 ${yearMenuOpen ? 'rotate-180' : ''}`} />
          </button>

          {yearMenuOpen && (
            <>
              <div
                className="fixed inset-0 z-30"
                onClick={() => setYearMenuOpen(false)}
              />
              <div className="absolute right-0 top-12 z-40 w-36 rounded-2xl bg-[#10192d] border border-[#2a3b5e] shadow-2xl p-1.5 space-y-1">
                {[new Date().getFullYear(), new Date().getFullYear() - 1, new Date().getFullYear() - 2].map((y) => {
                  const active = y === year;
                  return (
                    <button
                      key={y}
                      type="button"
                      data-sfx="regular"
                      onClick={() => {
                        setYear(y);
                        setYearMenuOpen(false);
                      }}
                      className={`w-full px-3 py-2 rounded-xl text-xs font-bold flex items-center justify-between cursor-pointer transition-colors ${
                        active
                          ? 'bg-[#2596be]/25 text-[#38bdf8] border border-[#38bdf8]/40'
                          : 'text-slate-200 hover:bg-white/10'
                      }`}
                    >
                      <span className="tabular-nums">{y}</span>
                      {active && <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8]" />}
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </div>

      {loading || !recap ? (
        <div className="h-64 rounded-3xl bg-[#0c1220] border border-[#242e44] animate-pulse" />
      ) : (
        <>
          {/* Hero Wrapped Mascot Card Preview */}
          <div className="p-5 rounded-3xl bg-gradient-to-br from-[#071124] via-[#0d1c38] to-[#1d1030] border border-[#38bdf8]/40 space-y-4 shadow-xl">
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-[11px] font-black uppercase tracking-wider text-[#38bdf8]">
                  KuroWrapped {recap.year}
                </div>
                <h2 className="text-xl font-black text-white mt-0.5">
                  {currentUser?.displayName || currentUser?.username || t('KuroTube Viewer', 'Penonton KuroTube')}
                </h2>
              </div>
              <TakoMascot size={54} expression="happy" />
            </div>

            {!recap.hasRealData ? (
              <div className="p-4 rounded-2xl bg-black/35 border border-[#242e44] text-xs text-slate-300 leading-relaxed">
                {tf("noNonDemoActivityHistoryYet", "Belum ada riwayat aktivitas non-demo di tahun {year}. Tonton video unggahan asli, buat klip, atau simpan catatan untuk mengisi KuroWrapped Anda secara otomatis.", { year: recap.year })}
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2.5">
                <div className="p-3 rounded-2xl bg-black/35 border border-[#242e44]">
                  <div className="text-[10px] font-bold text-slate-400 uppercase">{t('Watch Time', 'Waktu Tonton')}</div>
                  <div className="text-lg font-black text-white mt-0.5">
                    {recap.totalMinutes} {t('min', 'mnt')}
                  </div>
                  <div className="text-[11px] text-[#38bdf8]">
                    {recap.totalHours} {t('hrs', 'jam')}
                  </div>
                </div>
                <div className="p-3 rounded-2xl bg-black/35 border border-[#242e44]">
                  <div className="text-[10px] font-bold text-slate-400 uppercase">{t('Videos & Days', 'Video & Hari')}</div>
                  <div className="text-lg font-black text-white mt-0.5">
                    {recap.videosCount} {t('videos', 'video')}
                  </div>
                  <div className="text-[11px] text-slate-300">
                    {recap.activeDays} {t('active days', 'hari aktif')}
                  </div>
                </div>
                <div className="p-3 rounded-2xl bg-black/35 border border-[#242e44] flex items-center gap-2">
                  <Scissors className="w-4 h-4 text-[#38bdf8] shrink-0" />
                  <div>
                    <div className="text-sm font-black text-white">{recap.clipsCreatedCount}</div>
                    <div className="text-[10px] text-slate-400">{t('Clips created', 'Klip dibuat')}</div>
                  </div>
                </div>
                <div className="p-3 rounded-2xl bg-black/35 border border-[#242e44] flex items-center gap-2">
                  <NotebookPen className="w-4 h-4 text-[#f472b6] shrink-0" />
                  <div>
                    <div className="text-sm font-black text-white">{recap.notesSavedCount}</div>
                    <div className="text-[10px] text-slate-400">{t('Notes saved', 'Catatan disimpan')}</div>
                  </div>
                </div>
              </div>
            )}

            {/* Top Zones & Channels */}
            {recap.topZones.length > 0 && (
              <div className="space-y-1.5">
                <div className="text-[11px] font-extrabold text-[#f472b6] uppercase">{t('Top Zones', 'Zona Teratas')}</div>
                <div className="flex flex-wrap gap-1.5">
                  {recap.topZones.map((z, i) => (
                    <span
                      key={z.zone}
                      className="px-2.5 py-1 rounded-full bg-black/40 border border-[#242e44] text-xs font-bold text-white"
                    >
                      #{i + 1} {z.zone.toUpperCase()} ({z.minutes}m)
                    </span>
                  ))}
                </div>
              </div>
            )}

            {recap.topChannels.length > 0 && (
              <div className="space-y-1.5">
                <div className="text-[11px] font-extrabold text-[#38bdf8] uppercase">{t('Favorite Channels', 'Kanal Terfavorit')}</div>
                <div className="space-y-1">
                  {recap.topChannels.slice(0, 3).map((ch, idx) => (
                    <AnimatedListItem key={ch.channelName} index={idx} allowStagger={allowChannelsStagger}>
                    <div
                      className="px-3 py-2 rounded-xl bg-black/30 border border-[#242e44] flex items-center justify-between text-xs"
                    >
                      <span className="font-bold text-white flex items-center gap-1.5">
                        <Film className="w-3.5 h-3.5 text-[#38bdf8]" />
                        <span>
                          {idx + 1}. {ch.channelName}
                        </span>
                      </span>
                      <span className="font-mono text-slate-300">
                        {ch.minutes} {t('min', 'mnt')}
                      </span>
                    </div>
                    </AnimatedListItem>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Share / Download Card Actions */}
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              data-sfx="confirm"
              disabled={rendering}
              onClick={() => handleExportCard('save')}
              data-testid="kurowrapped_download_btn"
              className="kuro-press min-h-[48px] px-4 rounded-xl bg-[#141824] hover:bg-[#1a2234] border border-[#242e44] text-xs font-extrabold text-white flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 transition-colors"
            >
              <Download className="w-4 h-4 text-[#38bdf8]" />
              <span>{t('Download PNG Card', 'Unduh Kartu PNG')}</span>
            </button>
            <button
              type="button"
              data-sfx="confirm"
              disabled={rendering}
              onClick={() => handleExportCard('share')}
              data-testid="kurowrapped_share_btn"
              className="kuro-press min-h-[48px] px-4 rounded-xl bg-gradient-to-r from-[#2596be] to-[#38bdf8] text-xs font-extrabold text-white flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <Share2 className="w-4 h-4" />
              <span>{t('Share Card', 'Bagikan Kartu')}</span>
            </button>
          </div>

          <button
            type="button"
            data-sfx="navigation"
            onClick={() => navigate('/memories')}
            className="kuro-press w-full p-3.5 rounded-2xl bg-[#0e172c] border border-[#243252] hover:border-[#38bdf8]/50 flex items-center justify-between gap-3 text-left cursor-pointer transition-colors"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <CalendarHeart className="w-5 h-5 text-[#38bdf8] shrink-0" />
              <div className="min-w-0">
                <span className="text-xs font-black text-white block truncate">{t('On This Day Memories', 'Kenangan Pada Hari Ini')}</span>
                <span className="text-[11px] text-slate-400 block truncate">{t('View watches, clips & achievements from this day in past years', 'Lihat tontonan, klip & pencapaian di tanggal yang sama tahun lalu')}</span>
              </div>
            </div>
            <span className="text-xs font-bold text-[#38bdf8] shrink-0">{t('Open', 'Buka')}</span>
          </button>
        </>
      )}
    </div>
  );
};
