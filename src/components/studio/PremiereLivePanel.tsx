import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { VideoDoc } from '../../types';
import {
  LivePremiereIcon,
  ScheduleIcon,
  WarnIcon,
  PlayIcon,
  VideoTracksIcon,
} from '../icons/KuroIcons';
import { useT } from '../../i18n';

interface PremiereLivePanelProps {
  videos: VideoDoc[];
  onEditVideo: (video: VideoDoc) => void;
}

function formatCountdown(
  t: (en: string, id: string) => string,
  targetIso?: string,
  nowMs: number = Date.now()
): string {
  if (!targetIso) return t('Schedule not set', 'Jadwal belum diatur');
  const diff = new Date(targetIso).getTime() - nowMs;
  if (diff <= 0) return t('Already Live / Aired Now', 'Sudah Tayang / Live Sekarang');
  const totalSec = Math.floor(diff / 1000);
  const d = Math.floor(totalSec / 86400);
  const h = Math.floor((totalSec % 86400) / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  return d > 0
    ? `${d}${t('d', 'h')} ${h}${t('h', 'j')} ${m}m ${s}${t('s', 'd')}`
    : `${h}${t('h', 'j')} ${m}m ${s}${t('s', 'd')}`;
}

export const PremiereLivePanel: React.FC<PremiereLivePanelProps> = ({ videos, onEditVideo }) => {
  const { t } = useT();
  const navigate = useNavigate();
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [webrtcSupport] = useState(
    () => typeof window !== 'undefined' && 'RTCPeerConnection' in window
  );

  useEffect(() => {
    const timer = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const premieres = videos.filter((v) => v.visibility === 'scheduled' || v.isPremiere);

  return (
    <div className="space-y-4 w-full min-w-0 font-['KuroFont']">
      {/* Premieres section */}
      <div className="p-3.5 rounded-2xl bg-[#101624] border border-[#242e44] space-y-3.5 w-full min-w-0">
        <div className="flex items-start gap-2.5">
          <ScheduleIcon size={20} className="text-[#f472b6] shrink-0 mt-0.5" />
          <div className="min-w-0">
            <h3 className="text-sm font-bold text-white">{t('Premieres & Scheduled Releases', 'Premiere & Tayang Terjadwal')}</h3>
            <p className="text-xs text-slate-400">
              {t(
                'Premiere videos feature a countdown waiting room and real-time live chat before playback begins.',
                'Video Premiere memiliki ruang tunggu hitungan mundur serta live chat real-time sebelum pemutaran dimulai.'
              )}
            </p>
          </div>
        </div>

        {premieres.length === 0 ? (
          <div className="p-5 rounded-2xl bg-[#060b16] border border-dashed border-[#1d2c46] flex flex-col items-center gap-3 text-center">
            <img
              src="./KuroCon.png"
              alt="Kuro Premiere"
              decoding="sync"
              className="w-16 h-16 object-contain"
            />
            <div className="space-y-1 min-w-0">
              <div className="text-sm font-bold text-white">{t('No Premiere Schedules Yet', 'Belum Ada Jadwal Premiere')}</div>
              <p className="text-xs text-slate-400">
                {t(
                  'Open any video in the Content or Edit & Tracks tab, then set Visibility to Scheduled / Premiere.',
                  'Buka salah satu video di tab Konten atau Edit & Track, lalu atur Visibilitas ke Terjadwal / Premiere.'
                )}
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {premieres.map((p) => (
              <div
                key={p.id}
                className="p-3.5 rounded-2xl bg-[#0b101b] border border-[#242e44] flex flex-col gap-3 w-full min-w-0"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap min-w-0">
                    <span className="text-xs font-bold text-white truncate min-w-0 flex-1">{p.title}</span>
                    {p.isPremiere && (
                      <span className="px-2 py-0.5 rounded-md bg-[#f472b6]/15 text-[#f472b6] border border-[#f472b6]/35 text-[10px] font-bold shrink-0">
                        PREMIERE
                      </span>
                    )}
                  </div>
                  <div className="mt-1 text-xs text-[#38bdf8] font-mono">
                    {formatCountdown(t, p.scheduledAt, nowMs)}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    data-sfx="navigation"
                    onClick={() => navigate(`/watch/${p.id}`)}
                    className="inline-flex items-center gap-1.5 min-h-[42px] px-3.5 rounded-xl bg-[#2596be] hover:bg-[#38bdf8] text-[#050811] text-xs font-bold cursor-pointer"
                  >
                    <PlayIcon size={15} />
                    <span>{t('Open Waiting Room', 'Buka Ruang Tunggu')}</span>
                  </button>
                  <button
                    type="button"
                    data-sfx="navigation"
                    onClick={() => onEditVideo(p)}
                    className="min-h-[42px] px-3.5 rounded-xl bg-[#141a29] border border-[#242e44] text-xs font-semibold text-slate-200 hover:text-white cursor-pointer"
                  >
                    {t('Change Schedule', 'Ubah Jadwal')}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Honest Live Streaming Feasibility Disclosure */}
      <div className="p-4 sm:p-5 rounded-2xl bg-[#101624] border border-amber-500/35 space-y-3">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/35 flex items-center justify-center text-amber-300 shrink-0">
            <LivePremiereIcon size={20} />
          </div>
          <div className="min-w-0">
            <h3 className="text-base font-bold text-white">
              {t('Live Streaming Status', 'Status Siaran Langsung (Live Streaming)')}
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-slate-300 leading-relaxed">
              {t(
                'Real multi-viewer live streaming is not simulated or faked in this local WebView environment because RTMP/HLS or WebRTC broadcasting requires an external ingest server and SFU/CDN.',
                'Siaran langsung multi-penonton nyata tidak disimulasikan atau dipalsukan di lingkungan lokal WebView ini karena penyiaran RTMP/HLS atau WebRTC membutuhkan server ingest dan SFU/CDN eksternal.'
              )}
            </p>
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-[#0b101b] border border-[#242e44] space-y-2 text-xs text-slate-300 w-full min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-semibold text-slate-200 flex items-center gap-1.5">
              <VideoTracksIcon size={15} className="text-[#38bdf8] shrink-0" />
              <span>{t('Browser/WebView WebRTC Support:', 'Dukungan WebRTC Browser/WebView:')}</span>
            </span>
            <span className={`font-bold ${webrtcSupport ? 'text-emerald-400' : 'text-rose-400'}`}>
              {webrtcSupport
                ? t('RTCPeerConnection Available', 'RTCPeerConnection Tersedia')
                : t('Unavailable', 'Tidak Tersedia')}
            </span>
          </div>
          <div className="pt-1 border-t border-[#242e44] space-y-1">
            <div className="font-bold text-amber-300 flex items-center gap-1.5">
              <WarnIcon size={14} />
              <span>{t('Recommended Production Integration Options:', 'Opsi Integrasi Produksi yang Direkomendasikan:')}</span>
            </div>
            <p>
              {t(
                '1. LiveKit / Cloud Run WebRTC SFU: low-latency live broadcasting straight from camera with per-creator room tokens.',
                '1. LiveKit / Cloud Run WebRTC SFU: siaran langsung rendah latensi langsung dari kamera dengan token room per kreator.'
              )}
            </p>
            <p>
              {t(
                '2. Mux Live or Livepeer Studio: ingests RTMP streams from OBS/mobile apps and distributes HLS (.m3u8) URLs to the KuroTube player.',
                '2. Mux Live atau Livepeer Studio: menerima stream RTMP dari OBS/aplikasi seluler dan menyebarkan URL HLS (.m3u8) ke pemutar KuroTube.'
              )}
            </p>
            <p>
              {t(
                '3. Meanwhile, use the Premiere feature above for synchronized watch parties with a waiting room and real live chat.',
                '3. Sementara ini, gunakan fitur Premiere di atas untuk penayangan serentak dengan ruang tunggu dan live chat nyata.'
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
