import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BarChart3,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Eye,
  Film,
  Heart,
  Layers,
  Pencil,
  Play,
  Plus,
  Radio,
  ShieldCheck,
  Smartphone,
  Upload,
} from 'lucide-react';
import { VideoDoc } from '../../types';
import { formatDurationSec } from '../../utils/mediaProcessor';
import { getIntlLocale, useT } from '../../i18n';

interface StudioDashboardOverviewProps {
  creatorName: string;
  videos: VideoDoc[];
  onGoToUpload: (preferShort?: boolean, multipart?: boolean) => void;
  onGoToContent: () => void;
  onGoToAnalytics: () => void;
  onGoToPremiere?: () => void;
  onEditVideo: (video: VideoDoc) => void;
}

export const StudioDashboardOverview: React.FC<StudioDashboardOverviewProps> = ({
  creatorName,
  videos,
  onGoToUpload,
  onGoToContent,
  onGoToAnalytics,
  onGoToPremiere,
  onEditVideo,
}) => {
  const { language, t, tf } = useT();
  const navigate = useNavigate();
  const [showTips, setShowTips] = useState(false);

  const totalViews = videos.reduce((acc, v) => acc + (v.viewsCount || 0), 0);
  const publicCount = videos.filter((v) => v.visibility === 'public').length;
  const draftCount = Math.max(0, videos.length - publicCount);
  const recentVideos = videos.slice(0, 6);
  const latestVideo = videos[0] || null;
  const localeStr = getIntlLocale(language);

  return (
    <div className="w-full min-w-0 font-['KuroFont'] bg-[#00040C] text-slate-100">
      {/* Creator Studio Status Header Row */}
      <div className="px-4 py-3.5 border-b border-[#182133] flex items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="text-xs text-slate-400">{t('Creator Studio Menu', 'Menu Studio Kreator')}</div>
          <h2 className="text-base font-bold text-white truncate mt-0.5">
            {creatorName}
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            {publicCount} {t('public', 'publik')} • {draftCount} {t('private/draft', 'pribadi/draf')} • {totalViews.toLocaleString(localeStr)} {t('views', 'tayangan')}
          </p>
        </div>

        <button
          type="button"
          data-sfx="regular"
          onClick={() => onGoToUpload(false)}
          className="min-h-[40px] px-4 rounded-full bg-white hover:bg-slate-100 text-[#050811] text-xs font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>{t('Upload', 'Upload')}</span>
        </button>
      </div>

      {/* Edge-to-Edge Hairline Studio Menu Rows */}
      <div className="divide-y divide-[#182133]">
        <button
          type="button"
          data-sfx="regular"
          onClick={() => onGoToUpload(false)}
          className="w-full min-h-[58px] px-4 py-3 flex items-center gap-4 text-left hover:bg-[#090f1c] active:bg-[#0f1829] transition-colors cursor-pointer"
        >
          <Upload className="w-5 h-5 text-slate-200 shrink-0" />
          <div className="flex-1 min-w-0">
            <div className="text-[11px] text-slate-400 leading-tight">{t('Upload Video', 'Unggah Video')}</div>
            <div className="text-sm font-medium text-white truncate mt-0.5">
              {t('Select HD / 16:9 video file from device', 'Pilih berkas video HD / 16:9 dari perangkat')}
            </div>
          </div>
          <Plus className="w-5 h-5 text-slate-200 shrink-0" />
        </button>

        <button
          type="button"
          data-sfx="regular"
          onClick={() => onGoToUpload(true)}
          className="w-full min-h-[58px] px-4 py-3 flex items-center gap-4 text-left hover:bg-[#090f1c] active:bg-[#0f1829] transition-colors cursor-pointer"
        >
          <Smartphone className="w-5 h-5 text-slate-200 shrink-0" />
          <div className="flex-1 min-w-0">
            <div className="text-[11px] text-slate-400 leading-tight">Shorts</div>
            <div className="text-sm font-medium text-white truncate mt-0.5">
              {t('Create a vertical 9:16 upload', 'Buat unggahan vertikal 9:16')}
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-slate-300 shrink-0" />
        </button>

        <button
          type="button"
          data-sfx="regular"
          onClick={() => onGoToUpload(false, true)}
          className="w-full min-h-[58px] px-4 py-3 flex items-center gap-4 text-left hover:bg-[#090f1c] active:bg-[#0f1829] transition-colors cursor-pointer"
        >
          <Layers className="w-5 h-5 text-slate-200 shrink-0" />
          <div className="flex-1 min-w-0">
            <div className="text-[11px] text-slate-400 leading-tight">{t('Multi-Part Series', 'Seri Multi-Part')}</div>
            <div className="text-sm font-medium text-white truncate mt-0.5">
              {t('Upload sequential anime / tutorial episodes', 'Unggah episode anime / tutorial berurutan')}
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-slate-300 shrink-0" />
        </button>

        {latestVideo && (
          <button
            type="button"
            data-sfx="regular"
            onClick={() => onEditVideo(latestVideo)}
            className="w-full min-h-[58px] px-4 py-3 flex items-center gap-4 text-left hover:bg-[#090f1c] active:bg-[#0f1829] transition-colors cursor-pointer"
          >
            <Pencil className="w-5 h-5 text-slate-200 shrink-0" />
            <div className="flex-1 min-w-0">
              <div className="text-[11px] text-slate-400 leading-tight">{t('Add details', 'Tambahkan detail')}</div>
              <div className="text-sm font-medium text-white truncate mt-0.5">
                {t('Edit', 'Edit')} "{latestVideo.title}"
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-300 shrink-0" />
          </button>
        )}

        <button
          type="button"
          data-sfx="regular"
          onClick={onGoToAnalytics}
          className="w-full min-h-[58px] px-4 py-3 flex items-center gap-4 text-left hover:bg-[#090f1c] active:bg-[#0f1829] transition-colors cursor-pointer"
        >
          <BarChart3 className="w-5 h-5 text-slate-200 shrink-0" />
          <div className="flex-1 min-w-0">
            <div className="text-[11px] text-slate-400 leading-tight">{t('Channel Analytics', 'Analitik Kanal')}</div>
            <div className="text-sm font-medium text-white truncate mt-0.5">
              {totalViews.toLocaleString(localeStr)} {t('total views', 'tayangan keseluruhan')}
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-slate-300 shrink-0" />
        </button>

        <button
          type="button"
          data-sfx="regular"
          onClick={onGoToContent}
          className="w-full min-h-[58px] px-4 py-3 flex items-center gap-4 text-left hover:bg-[#090f1c] active:bg-[#0f1829] transition-colors cursor-pointer"
        >
          <Film className="w-5 h-5 text-slate-200 shrink-0" />
          <div className="flex-1 min-w-0">
            <div className="text-[11px] text-slate-400 leading-tight">{t('Manage Content & Playlists', 'Kelola Konten & Playlist')}</div>
            <div className="text-sm font-medium text-white truncate mt-0.5">
              {videos.length} {t('videos, comments & community posts', 'video, komentar & postingan komunitas')}
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-slate-300 shrink-0" />
        </button>

        {onGoToPremiere && (
          <button
            type="button"
            data-sfx="regular"
            onClick={onGoToPremiere}
            className="w-full min-h-[58px] px-4 py-3 flex items-center gap-4 text-left hover:bg-[#090f1c] active:bg-[#0f1829] transition-colors cursor-pointer"
          >
            <Radio className="w-5 h-5 text-slate-200 shrink-0" />
            <div className="flex-1 min-w-0">
              <div className="text-[11px] text-slate-400 leading-tight">{t('Schedule & Premiere', 'Jadwal & Premiere')}</div>
              <div className="text-sm font-medium text-white truncate mt-0.5">
                {t('Set up premiere countdown', 'Atur hitung mundur tayang perdana')}
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-300 shrink-0" />
          </button>
        )}

        {showTips && (
          <div className="px-4 py-3.5 bg-[#050912] flex items-start gap-4">
            <ShieldCheck className="w-5 h-5 text-slate-300 shrink-0 mt-0.5" />
            <div className="min-w-0 flex-1 space-y-1">
              <div className="text-sm font-medium text-white">{t('Studio Compliance & Quality', 'Kepatuhan & Kualitas Studio')}</div>
              <p className="text-xs text-slate-400 leading-relaxed">
                {t(
                  'Use the edit button on each video to manage Visibility, Audience COPPA, title @channel mentions, Paid Promotions, Timeline Chapters, AI Subtitles, and End Screens.',
                  'Gunakan tombol edit pada setiap video untuk mengatur Visibilitas, COPPA Audiens, @mention channel di judul, Promosi Berbayar, Babak Timeline, Subtitle AI, serta Layar Akhir.'
                )}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Collapsible Toggle Pill */}
      <div className="px-4 py-3.5 border-t border-[#182133]">
        <button
          type="button"
          data-sfx={showTips ? 'cancel' : 'regular'}
          onClick={() => setShowTips((prev) => !prev)}
          className="w-full min-h-[44px] rounded-full bg-[#1a1f2b] hover:bg-[#232a3a] text-sm font-semibold text-white flex items-center justify-center gap-2 transition-colors cursor-pointer"
        >
          <span>{showTips ? t('Show less', 'Tampilkan lebih sedikit') : t('Show more', 'Tampilkan lebih banyak')}</span>
          {showTips ? (
            <ChevronUp className="w-4 h-4 text-slate-300" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-300" />
          )}
        </button>
      </div>

      {/* Recent Content Hairline List */}
      <div className="border-t border-[#182133]">
        <div className="px-4 py-2.5 flex items-center justify-between bg-[#050912] border-b border-[#182133]">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            {t('Recent Content', 'Konten Terbaru')}
          </span>
          {videos.length > 0 && (
            <button
              type="button"
              data-sfx="regular"
              onClick={onGoToContent}
              className="text-xs font-semibold text-white hover:text-slate-300 inline-flex items-center gap-0.5 cursor-pointer"
            >
              <span>{t('View all', 'Lihat semua')} ({videos.length})</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>

        {recentVideos.length === 0 ? (
          <div className="px-4 py-8 text-center space-y-2.5">
            <img
              src="./KuroCon.png"
              alt="Kuro Studio"
              decoding="sync"
              className="w-12 h-12 object-contain mx-auto opacity-90"
            />
            <div className="text-sm font-semibold text-white">{t('No videos on this channel yet', 'Belum ada video di kanal ini')}</div>
            <p className="text-xs text-slate-400 max-w-xs mx-auto">
              {t('Tap Upload above to select a video and complete its publishing details.', 'Ketuk Upload di atas untuk memilih video dan melengkapi detail publikasinya.')}
            </p>
          </div>
        ) : (
          <div className="divide-y divide-[#182133]">
            {recentVideos.map((v) => (
              <div
                key={v.id}
                className="px-4 py-3 flex items-center gap-3 hover:bg-[#090f1c] transition-colors"
              >
                <button
                  type="button"
                  data-sfx="regular"
                  onClick={() => onEditVideo(v)}
                  className="flex-1 min-w-0 flex items-center gap-3 text-left cursor-pointer"
                >
                  <div className="relative w-24 aspect-video rounded-lg bg-[#0b101c] shrink-0 overflow-hidden">
                    {v.thumbnailUrl ? (
                      <img
                        src={v.thumbnailUrl}
                        alt={v.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-500">
                        <Film className="w-4 h-4" />
                      </div>
                    )}
                    <span className="absolute bottom-1 right-1 px-1 py-0.5 rounded bg-black/80 text-[9px] font-mono text-white">
                      {v.durationFormatted || formatDurationSec(v.duration || 0)}
                    </span>
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold text-white truncate">{v.title}</div>
                    <div className="mt-1 flex items-center gap-2.5 text-[11px] text-slate-400">
                      <span className="capitalize text-slate-300">
                        {v.visibility === 'unlisted'
                          ? t('Unlisted', 'Tidak publik')
                          : v.visibility === 'private'
                            ? t('Private', 'Pribadi')
                            : v.visibility === 'scheduled'
                              ? t('Scheduled', 'Terjadwal')
                              : t('Public', 'Publik')}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Eye className="w-3 h-3" />
                        {v.viewsCount || 0}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Heart className="w-3 h-3" />
                        {v.likesCount || 0}
                      </span>
                    </div>
                  </div>
                </button>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    data-sfx="navigation"
                    onClick={() => onEditVideo(v)}
                    aria-label={tf("editDetails", "Edit detail {title}", { title: v.title })}
                    className="min-w-[40px] min-h-[40px] rounded-full hover:bg-[#161f33] text-slate-200 flex items-center justify-center cursor-pointer"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    data-sfx="navigation"
                    onClick={() => navigate(`/watch/${v.id}`)}
                    aria-label={tf("play", "Putar {title}", { title: v.title })}
                    className="min-w-[40px] min-h-[40px] rounded-full hover:bg-[#161f33] text-slate-300 flex items-center justify-center cursor-pointer"
                  >
                    <Play className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
