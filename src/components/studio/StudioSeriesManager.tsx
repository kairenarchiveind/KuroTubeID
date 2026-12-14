import React, { useEffect, useState, useCallback } from 'react';
import {
  Tv,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Calendar,
  Save,
  Film,
  Layers,
} from 'lucide-react';
import {
  listSeries,
  getSeriesDetail,
  createOrUpdateSeries,
  deleteSeries,
  createOrUpdateSeason,
  deleteSeason,
  reorderSeasons,
  createOrUpdateEpisode,
  deleteEpisode,
  reorderEpisodes,
  saveReleaseScheduleEntry,
  SeriesDetailBundle,
} from '../../services/seriesService';
import { getLocalizedZoneList } from '../../data/zones';
import { SeriesDoc, VideoDoc } from '../../types';
import { authService } from '../../services';
import { useToastStore } from '../../store/useToastStore';
import { soundManager } from '../../services/soundManager';
import { useT } from '../../i18n';

interface StudioSeriesManagerProps {
  creatorVideos: VideoDoc[];
}

export const StudioSeriesManager: React.FC<StudioSeriesManagerProps> = ({ creatorVideos }) => {
  const addToast = useToastStore((s) => s.addToast);
  const { language, t, tf } = useT();
  const currentUser = authService.getCurrentUser();

  const [mySeries, setMySeries] = useState<SeriesDoc[]>([]);
  const [selectedSeriesId, setSelectedSeriesId] = useState<string>('');
  const [detail, setDetail] = useState<SeriesDetailBundle | null>(null);
  const [selectedSeasonId, setSelectedSeasonId] = useState<string>('');
  const [loading, setLoading] = useState(true);

  // Series create form
  const [newTitle, setNewTitle] = useState('');
  const [newCoverUrl, setNewCoverUrl] = useState('./thumbnails/demo_01.jpg');
  const [newSynopsis, setNewSynopsis] = useState('');
  const [newTags, setNewTags] = useState('Anime, Action, Sci-Fi');
  const [newZone, setNewZone] = useState('anime');

  // Season form
  const [seasonTitle, setSeasonTitle] = useState('');

  // Episode form
  const [epNumber, setEpNumber] = useState(1);
  const [epTitle, setEpTitle] = useState('');
  const [epVideoId, setEpVideoId] = useState('');
  const [epSynopsis, setEpSynopsis] = useState('');

  // Release schedule form
  const [schedDateTime, setSchedDateTime] = useState('');
  const [schedEpNum, setSchedEpNum] = useState(1);
  const [schedEpTitle, setSchedEpTitle] = useState('');

  const loadSeries = useCallback(async () => {
    if (!currentUser) return;
    setLoading(true);
    try {
      const list = await listSeries({ ownerUid: currentUser.id });
      setMySeries(list);
      const targetId =
        selectedSeriesId && list.some((s) => s.id === selectedSeriesId)
          ? selectedSeriesId
          : list[0]?.id || '';
      setSelectedSeriesId(targetId);
      if (targetId) {
        const d = await getSeriesDetail(targetId);
        setDetail(d);
        if (d && d.seasons.length > 0) {
          setSelectedSeasonId((prev) =>
            d.seasons.some((s) => s.id === prev) ? prev : d.seasons[0].id
          );
        } else {
          setSelectedSeasonId('');
        }
      } else {
        setDetail(null);
      }
    } finally {
      setLoading(false);
    }
  }, [currentUser?.id, selectedSeriesId]);

  useEffect(() => {
    loadSeries();
  }, [loadSeries]);

  useEffect(() => {
    if (!epVideoId && creatorVideos.length > 0) {
      setEpVideoId(creatorVideos[0].id);
    }
  }, [creatorVideos, epVideoId]);

  const handleCreateSeries = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    try {
      const created = await createOrUpdateSeries({
        title: newTitle.trim(),
        coverUrl: newCoverUrl.trim() || './thumbnails/demo_01.jpg',
        synopsis: newSynopsis.trim() || t('Official animated series.', 'Serial animasi resmi.'),
        tags: newTags
          .split(',')
          .map((tg) => tg.trim())
          .filter(Boolean),
        zone: newZone,
      });
      soundManager.playConfirm();
      addToast(tf("seriesCreated", "Serial \"{title}\" berhasil dibuat!", { title: created.title }), 'success');
      setNewTitle('');
      setNewSynopsis('');
      setSelectedSeriesId(created.id);
      await loadSeries();
    } catch (err: any) {
      addToast(err?.message || t('Failed to create series.', 'Gagal membuat serial.'), 'error');
    }
  };

  const handleDeleteSeries = async (id: string) => {
    try {
      await deleteSeries(id);
      soundManager.playCancel();
      addToast(t('Series deleted.', 'Serial dihapus.'), 'info');
      setSelectedSeriesId('');
      await loadSeries();
    } catch (err: any) {
      addToast(err?.message || t('Failed to delete series.', 'Gagal menghapus serial.'), 'error');
    }
  };

  const handleAddSeason = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSeriesId || !detail) return;
    const nextNum = detail.seasons.length + 1;
    try {
      const created = await createOrUpdateSeason({
        seriesId: selectedSeriesId,
        seasonNumber: nextNum,
        title: seasonTitle.trim() || `Season ${nextNum}`,
      });
      setSeasonTitle('');
      setSelectedSeasonId(created.id);
      soundManager.playConfirm();
      addToast(tf("seasonAdded", "Season {nextNum} ditambahkan!", { nextNum }), 'success');
      await loadSeries();
    } catch (err: any) {
      addToast(err?.message || t('Failed to add season.', 'Gagal menambah season.'), 'error');
    }
  };

  const handleMoveSeason = async (idx: number, dir: -1 | 1) => {
    if (!detail) return;
    const arr = [...detail.seasons];
    const swapIdx = idx + dir;
    if (swapIdx < 0 || swapIdx >= arr.length) return;
    [arr[idx], arr[swapIdx]] = [arr[swapIdx], arr[idx]];
    await reorderSeasons(detail.series.id, arr.map((s) => s.id));
    await loadSeries();
  };

  const handleAddEpisode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSeriesId || !selectedSeasonId || !epVideoId) {
      addToast(t('Select a season and video first.', 'Pilih season dan video terlebih dahulu.'), 'warning');
      return;
    }
    const vid = creatorVideos.find((v) => v.id === epVideoId);
    try {
      await createOrUpdateEpisode({
        seriesId: selectedSeriesId,
        seasonId: selectedSeasonId,
        episodeNumber: epNumber,
        title: epTitle.trim() || vid?.title || `Episode ${epNumber}`,
        coverUrl: vid?.thumbnailUrl || detail?.series.coverUrl || './thumbnails/demo_01.jpg',
        synopsis: epSynopsis.trim() || vid?.description || '',
        releaseDate: new Date().toISOString(),
        videoId: epVideoId,
      });
      setEpTitle('');
      setEpSynopsis('');
      setEpNumber((n) => n + 1);
      soundManager.playConfirm();
      addToast(t('Episode added to season!', 'Episode ditambahkan ke season!'), 'success');
      await loadSeries();
    } catch (err: any) {
      addToast(err?.message || t('Failed to add episode.', 'Gagal menambah episode.'), 'error');
    }
  };

  const handleMoveEpisode = async (idx: number, dir: -1 | 1) => {
    const activeSeason = detail?.seasons.find((s) => s.id === selectedSeasonId);
    if (!activeSeason) return;
    const eps = [...activeSeason.episodes];
    const swapIdx = idx + dir;
    if (swapIdx < 0 || swapIdx >= eps.length) return;
    [eps[idx], eps[swapIdx]] = [eps[swapIdx], eps[idx]];
    await reorderEpisodes(activeSeason.id, eps.map((e) => e.id));
    await loadSeries();
  };

  const handleSaveSchedule = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSeriesId || !schedDateTime) return;
    try {
      await saveReleaseScheduleEntry({
        seriesId: selectedSeriesId,
        episodeNumber: schedEpNum,
        episodeTitle: schedEpTitle.trim() || `Episode ${schedEpNum}`,
        releaseAtIso: new Date(schedDateTime).toISOString(),
      });
      setSchedEpTitle('');
      soundManager.playConfirm();
      addToast(t('Release schedule added to Calendar!', 'Jadwal rilis ditambahkan ke Kalender!'), 'success');
    } catch (err: any) {
      addToast(err?.message || t('Failed to save release schedule.', 'Gagal menyimpan jadwal rilis.'), 'error');
    }
  };

  const activeSeason = detail?.seasons.find((s) => s.id === selectedSeasonId);

  return (
    <div className="space-y-6">
      {/* Create Series Form */}
      <form
        onSubmit={handleCreateSeries}
        className="rounded-2xl bg-[#0b1324] border border-white/10 p-5 space-y-4"
      >
        <h3 className="text-sm font-bold text-white flex items-center gap-2">
          <Tv className="w-4 h-4 text-[#38bdf8]" />
          {t('Create New Series', 'Buat Serial Baru')}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <input
            type="text"
            data-testid="studio_series_title_input"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder={t('Series title (e.g. Azure Horizon)', 'Judul Serial (misal: Azure Horizon)')}
            required
            className="min-h-[42px] px-3 rounded-xl bg-[#070b14] border border-white/15 text-xs text-white"
          />
          <select
            value={newZone}
            onChange={(e) => setNewZone(e.target.value)}
            className="min-h-[42px] px-3 rounded-xl bg-[#070b14] border border-white/15 text-xs text-white"
          >
            {getLocalizedZoneList(language).map((z) => (
              <option key={z.id} value={z.id}>
                {t('Zone:', 'Zona:')} {z.nameEn}
              </option>
            ))}
          </select>
          <input
            type="text"
            value={newTags}
            onChange={(e) => setNewTags(e.target.value)}
            placeholder={t('Comma-separated tags (Anime, Action...)', 'Tag dipisah koma (Anime, Action...)')}
            className="min-h-[42px] px-3 rounded-xl bg-[#070b14] border border-white/15 text-xs text-white"
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <input
            type="text"
            value={newCoverUrl}
            onChange={(e) => setNewCoverUrl(e.target.value)}
            placeholder={t('Cover image URL', 'URL Gambar Cover')}
            className="min-h-[42px] px-3 rounded-xl bg-[#070b14] border border-white/15 text-xs text-white"
          />
          <input
            type="text"
            value={newSynopsis}
            onChange={(e) => setNewSynopsis(e.target.value)}
            placeholder={t('Short series synopsis...', 'Sinopsis singkat serial...')}
            className="min-h-[42px] px-3 rounded-xl bg-[#070b14] border border-white/15 text-xs text-white"
          />
        </div>
        <button
          type="submit"
          data-sfx="none"
          data-testid="studio_create_series_button"
          className="min-h-[42px] px-5 rounded-xl bg-[#2596be] hover:bg-[#38bdf8] text-white text-xs font-bold inline-flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          {t('Save New Series', 'Simpan Serial Baru')}
        </button>
      </form>

      {/* Series Selector */}
      {loading ? (
        <div className="h-32 rounded-2xl bg-[#0b1324] animate-pulse" />
      ) : mySeries.length === 0 ? (
        <div className="rounded-2xl bg-[#0b1324] border border-white/10 p-6 text-center text-xs text-slate-400">
          {t('You do not have any series yet. Create your first series above!', 'Anda belum memiliki serial. Buat serial pertama Anda di atas!')}
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            {mySeries.map((s) => (
              <button
                key={s.id}
                type="button"
                data-sfx="regular"
                data-testid={`studio_select_series_${s.id}`}
                onClick={() => setSelectedSeriesId(s.id)}
                className={`min-h-[40px] px-4 rounded-xl border text-xs font-bold ${
                  selectedSeriesId === s.id
                    ? 'bg-[#2596be]/20 border-[#38bdf8] text-[#38bdf8]'
                    : 'bg-[#0b1324] border-white/10 text-slate-300'
                }`}
              >
                {s.title} ({s.seasonsCount}S / {s.episodesCount}Ep)
              </button>
            ))}
          </div>

          {detail && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {/* Seasons Panel */}
              <div className="rounded-2xl bg-[#0b1324] border border-white/10 p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    <Layers className="w-4 h-4 text-[#38bdf8]" />
                    {t('Seasons for', 'Season untuk')} {detail.series.title}
                  </h4>
                  <button
                    type="button"
                    data-sfx="none"
                    onClick={() => handleDeleteSeries(detail.series.id)}
                    className="text-xs text-rose-400 hover:underline flex items-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    {t('Delete Series', 'Hapus Serial')}
                  </button>
                </div>

                <form onSubmit={handleAddSeason} className="flex gap-2">
                  <input
                    type="text"
                    value={seasonTitle}
                    onChange={(e) => setSeasonTitle(e.target.value)}
                    placeholder={tf("seasonTitle", "Judul Season {value1}", { value1: detail.seasons.length + 1 })}
                    className="flex-1 min-h-[40px] px-3 rounded-xl bg-[#070b14] border border-white/15 text-xs text-white"
                  />
                  <button
                    type="submit"
                    data-sfx="none"
                    data-testid="studio_add_season_button"
                    className="min-h-[40px] px-4 rounded-xl bg-[#2596be] text-white text-xs font-bold"
                  >
                    + Season
                  </button>
                </form>

                <div className="space-y-2">
                  {detail.seasons.map((s, idx) => (
                    <div
                      key={s.id}
                      data-sfx="regular"
                      onClick={() => setSelectedSeasonId(s.id)}
                      className={`p-3 rounded-xl border cursor-pointer flex items-center justify-between gap-2 ${
                        selectedSeasonId === s.id
                          ? 'bg-[#2596be]/15 border-[#38bdf8]'
                          : 'bg-[#070b14] border-white/10'
                      }`}
                    >
                      <div className="text-xs font-semibold text-white">
                        S{s.seasonNumber}: {s.title} ({s.episodes.length} Ep)
                      </div>
                      <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                        <button
                          type="button"
                          data-sfx="regular"
                          onClick={() => handleMoveSeason(idx, -1)}
                          disabled={idx === 0}
                          className="p-1.5 rounded-lg hover:bg-white/10 disabled:opacity-30"
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          data-sfx="regular"
                          onClick={() => handleMoveSeason(idx, 1)}
                          disabled={idx === detail.seasons.length - 1}
                          className="p-1.5 rounded-lg hover:bg-white/10 disabled:opacity-30"
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          data-sfx="none"
                          onClick={async () => {
                            await deleteSeason(s.id);
                            soundManager.playCancel();
                            await loadSeries();
                          }}
                          className="p-1.5 rounded-lg hover:bg-rose-500/20 text-rose-400"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Episodes Panel */}
              <div className="rounded-2xl bg-[#0b1324] border border-white/10 p-5 space-y-4">
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <Film className="w-4 h-4 text-[#38bdf8]" />
                  Episode {activeSeason ? `(${activeSeason.title})` : ''}
                </h4>

                <form onSubmit={handleAddEpisode} className="space-y-2.5">
                  <div className="grid grid-cols-4 gap-2">
                    <input
                      type="number"
                      min={1}
                      value={epNumber}
                      onChange={(e) => setEpNumber(Number(e.target.value) || 1)}
                      className="min-h-[40px] px-3 rounded-xl bg-[#070b14] border border-white/15 text-xs text-white"
                      placeholder="Ep #"
                    />
                    <input
                      type="text"
                      value={epTitle}
                      onChange={(e) => setEpTitle(e.target.value)}
                      placeholder={t('Episode Title', 'Judul Episode')}
                      className="col-span-3 min-h-[40px] px-3 rounded-xl bg-[#070b14] border border-white/15 text-xs text-white"
                    />
                  </div>
                  <select
                    value={epVideoId}
                    onChange={(e) => setEpVideoId(e.target.value)}
                    className="w-full min-h-[40px] px-3 rounded-xl bg-[#070b14] border border-white/15 text-xs text-white"
                  >
                    <option value="">{t('-- Select Channel Video --', '-- Pilih Video Channel --')}</option>
                    {creatorVideos.map((v) => (
                      <option key={v.id} value={v.id}>
                        {v.title}
                      </option>
                    ))}
                  </select>
                  <button
                    type="submit"
                    data-sfx="none"
                    data-testid="studio_add_episode_button"
                    className="min-h-[40px] px-4 rounded-xl bg-[#2596be] hover:bg-[#38bdf8] text-white text-xs font-bold"
                  >
                    {t('+ Add Episode to Season', '+ Tambah Episode ke Season')}
                  </button>
                </form>

                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {(activeSeason?.episodes || []).map((ep, idx) => (
                    <div
                      key={ep.id}
                      className="p-2.5 rounded-xl bg-[#070b14] border border-white/10 flex items-center justify-between gap-2"
                    >
                      <div className="text-xs text-white truncate">
                        Ep {ep.episodeNumber} • {ep.title}
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          data-sfx="regular"
                          onClick={() => handleMoveEpisode(idx, -1)}
                          disabled={idx === 0}
                          className="p-1.5 rounded-lg hover:bg-white/10 disabled:opacity-30"
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          data-sfx="regular"
                          onClick={() => handleMoveEpisode(idx, 1)}
                          disabled={idx === (activeSeason?.episodes.length || 0) - 1}
                          className="p-1.5 rounded-lg hover:bg-white/10 disabled:opacity-30"
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          data-sfx="none"
                          onClick={async () => {
                            await deleteEpisode(ep.id);
                            soundManager.playCancel();
                            await loadSeries();
                          }}
                          className="p-1.5 rounded-lg hover:bg-rose-500/20 text-rose-400"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Release Schedule Publisher */}
          {detail && (
            <form
              onSubmit={handleSaveSchedule}
              className="rounded-2xl bg-[#0b1324] border border-white/10 p-5 space-y-3"
            >
              <h4 className="text-sm font-bold text-white flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#38bdf8]" />
                {t('Schedule Episode Release', 'Jadwalkan Rilis Episode')} ({detail.series.title})
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-2.5">
                <input
                  type="number"
                  min={1}
                  value={schedEpNum}
                  onChange={(e) => setSchedEpNum(Number(e.target.value) || 1)}
                  className="min-h-[40px] px-3 rounded-xl bg-[#070b14] border border-white/15 text-xs text-white"
                  placeholder="Episode #"
                />
                <input
                  type="text"
                  value={schedEpTitle}
                  onChange={(e) => setSchedEpTitle(e.target.value)}
                  placeholder={t('Upcoming Episode Title', 'Judul Episode Mendatang')}
                  className="min-h-[40px] px-3 rounded-xl bg-[#070b14] border border-white/15 text-xs text-white"
                />
                <input
                  type="datetime-local"
                  value={schedDateTime}
                  onChange={(e) => setSchedDateTime(e.target.value)}
                  required
                  className="min-h-[40px] px-3 rounded-xl bg-[#070b14] border border-white/15 text-xs text-white"
                />
                <button
                  type="submit"
                  data-sfx="none"
                  className="min-h-[40px] px-4 rounded-xl bg-[#2596be] hover:bg-[#38bdf8] text-white text-xs font-bold flex items-center justify-center gap-1.5"
                >
                  <Save className="w-3.5 h-3.5" />
                  {t('Save Schedule', 'Simpan Jadwal')}
                </button>
              </div>
            </form>
          )}
        </div>
      )}
    </div>
  );
};
