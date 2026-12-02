import React, { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Code2,
  Copy,
  Download,
  Globe,
  Lock,
  QrCode,
  Share2,
  X,
} from 'lucide-react';
import {
  buildEmbedIframeHtml,
  buildEmbedUrl,
  buildWatchShareUrl,
  evaluateEmbedAccess,
  generateSocialMetaBundle,
  handleOEmbedRequest,
} from '../../services/embedShareService';
import { renderQrSvgString } from '../../utils/qrSvg';
import { triggerTextFileDownload } from '../../utils/libraryPortability';
import { ChannelDoc, SocialMetaBundleDto, TrackDoc, VideoItem } from '../../types';
import { useToastStore } from '../../store/useToastStore';
import { useT } from '../../i18n';

interface ShareEmbedModalProps {
  open: boolean;
  onClose: () => void;
  video: VideoItem;
  channel?: ChannelDoc | null;
  tracks: TrackDoc[];
  currentPlaybackSec: number;
}

export const ShareEmbedModal: React.FC<ShareEmbedModalProps> = ({
  open,
  onClose,
  video,
  channel,
  tracks,
  currentPlaybackSec,
}) => {
  const { addToast } = useToastStore();
  const { t, tf } = useT();
  const [tab, setTab] = useState<'share' | 'embed' | 'social'>('share');
  const [includeTimestamp, setIncludeTimestamp] = useState(currentPlaybackSec >= 1);
  const [startSec, setStartSec] = useState(Math.max(0, Math.floor(currentPlaybackSec)));
  const [autoplayMuted, setAutoplayMuted] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [selectedAudioLang, setSelectedAudioLang] = useState('');
  const [selectedSubLang, setSelectedSubLang] = useState('');
  const [embedWidth, setEmbedWidth] = useState(640);
  const [embedHeight, setEmbedHeight] = useState(360);
  const [oembedJson, setOembedJson] = useState<string>('');
  const [socialMeta, setSocialMeta] = useState<SocialMetaBundleDto | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setStartSec(Math.max(0, Math.floor(currentPlaybackSec)));
      setIncludeTimestamp(currentPlaybackSec >= 1);
    }
  }, [currentPlaybackSec, open]);

  const access = useMemo(
    () =>
      evaluateEmbedAccess({
        video: {
          id: video.id,
          visibility: video.visibility,
          moderationStatus: video.moderationStatus,
          allowEmbeds: video.allowEmbeds,
          status: video.status,
        },
        channel,
      }),
    [channel, video.allowEmbeds, video.id, video.moderationStatus, video.status, video.visibility]
  );

  const shareUrl = useMemo(
    () =>
      buildWatchShareUrl({
        videoId: video.id,
        startSec: includeTimestamp ? startSec : 0,
      }),
    [includeTimestamp, startSec, video.id]
  );

  const qrSvg = useMemo(() => renderQrSvgString(shareUrl, 2), [shareUrl]);

  const embedUrl = useMemo(
    () =>
      buildEmbedUrl({
        videoId: video.id,
        startSec: includeTimestamp ? startSec : 0,
        autoplay: autoplayMuted,
        muted: autoplayMuted,
        controls: showControls,
        audioLang: selectedAudioLang || undefined,
        subLang: selectedSubLang || undefined,
        width: embedWidth,
        height: embedHeight,
      }),
    [
      autoplayMuted,
      embedHeight,
      embedWidth,
      includeTimestamp,
      selectedAudioLang,
      selectedSubLang,
      showControls,
      startSec,
      video.id,
    ]
  );

  const iframeCode = useMemo(
    () =>
      buildEmbedIframeHtml({
        videoId: video.id,
        title: video.title,
        startSec: includeTimestamp ? startSec : 0,
        autoplay: autoplayMuted,
        muted: autoplayMuted,
        controls: showControls,
        audioLang: selectedAudioLang || undefined,
        subLang: selectedSubLang || undefined,
        width: embedWidth,
        height: embedHeight,
      }),
    [
      autoplayMuted,
      embedHeight,
      embedWidth,
      includeTimestamp,
      selectedAudioLang,
      selectedSubLang,
      showControls,
      startSec,
      video.id,
      video.title,
    ]
  );

  useEffect(() => {
    if (!open || tab !== 'social') return;
    let active = true;
    void Promise.all([
      handleOEmbedRequest({ url: shareUrl, maxwidth: embedWidth, maxheight: embedHeight }),
      generateSocialMetaBundle(video.id),
    ]).then(([oe, sm]) => {
      if (!active) return;
      setOembedJson(JSON.stringify(oe.body, null, 2));
      setSocialMeta(sm);
    });
    return () => {
      active = false;
    };
  }, [embedHeight, embedWidth, open, shareUrl, tab, video.id]);

  if (!open) return null;

  const copyText = async (txt: string, key: string) => {
    try {
      await navigator.clipboard.writeText(txt);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey((p) => (p === key ? null : p)), 1800);
      addToast(t('Copied to clipboard', 'Berhasil disalin ke clipboard'), 'success');
    } catch {
      addToast(t('Failed to copy text.', 'Gagal menyalin teks.'), 'error');
    }
  };

  const audioTracks = tracks.filter((t) => t.type === 'audio');
  const subtitleTracks = tracks.filter((t) => t.type === 'subtitle');

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={t('Share & Embed Video', 'Bagikan & Sematkan Video')}
    >
      <div className="w-full sm:max-w-xl rounded-t-3xl sm:rounded-3xl bg-[#090d16] border border-[#1f293d] text-slate-100 max-h-[90vh] flex flex-col overflow-hidden">
        <div className="px-4 py-3 border-b border-[#182133] flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-bold text-white">
            <Share2 className="w-4 h-4 text-[#38bdf8]" />
            <span>{t('Share, QR & Embed', 'Bagikan, QR & Sematkan')}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('Close share dialog', 'Tutup dialog bagikan')}
            className="min-w-[40px] min-h-[40px] rounded-full hover:bg-white/10 inline-flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-3 gap-1 p-2 border-b border-[#182133] bg-[#060911]">
          {[
            { id: 'share', label: t('Link & QR', 'Tautan & QR'), icon: QrCode },
            { id: 'embed', label: t('Embed', 'Sematkan'), icon: Code2 },
            { id: 'social', label: 'oEmbed & OG', icon: Globe },
          ].map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id as any)}
                className={`min-h-[40px] rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                  active ? 'bg-white text-[#050811]' : 'text-slate-300 hover:bg-white/5'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        <div className="p-4 overflow-y-auto space-y-3.5">
          {/* Timestamp toggle shared across Share & Embed */}
          <div className="p-3 rounded-2xl bg-[#0e1422] border border-[#1f293d] flex flex-wrap items-center justify-between gap-2">
            <label className="flex items-center gap-2 text-xs font-semibold text-white cursor-pointer">
              <input
                type="checkbox"
                checked={includeTimestamp}
                onChange={(e) => setIncludeTimestamp(e.target.checked)}
              />
              <span>{t('Start at specific time (?t=)', 'Mulai pada detik tertentu (?t=)')}</span>
            </label>
            <div className="flex items-center gap-1.5">
              <input
                type="number"
                min={0}
                value={startSec}
                disabled={!includeTimestamp}
                onChange={(e) => setStartSec(Math.max(0, Number(e.target.value) || 0))}
                aria-label={t('Start seconds', 'Detik mulai')}
                className="w-20 min-h-[36px] rounded-xl bg-[#050912] border border-[#242e44] px-2 text-xs text-white disabled:opacity-45"
              />
              <span className="text-[11px] text-slate-400">{t('sec', 'detik')}</span>
            </div>
          </div>

          {tab === 'share' && (
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  readOnly
                  value={shareUrl}
                  aria-label={t('KuroTube share link', 'Tautan berbagi KuroTube')}
                  className="flex-1 min-h-[42px] rounded-xl bg-[#050912] border border-[#242e44] px-3 text-xs font-mono text-sky-300"
                />
                <button
                  type="button"
                  onClick={() => void copyText(shareUrl, 'share-url')}
                  className="min-h-[42px] px-3.5 rounded-xl bg-white text-[#050811] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  {copiedKey === 'share-url' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{t('Copy', 'Salin')}</span>
                </button>
              </div>

              <div className="p-4 rounded-2xl bg-[#0e1422] border border-[#1f293d] flex flex-col sm:flex-row items-center gap-4">
                <div
                  className="w-36 h-36 rounded-2xl bg-white p-2 shrink-0 overflow-hidden"
                  dangerouslySetInnerHTML={{ __html: qrSvg }}
                  aria-label={t('Video link QR code', 'Kode QR tautan video')}
                />
                <div className="space-y-2 text-center sm:text-left">
                  <div className="text-xs font-bold text-white">
                    {t('Reed-Solomon QR Code', 'Kode QR Reed-Solomon')}
                  </div>
                  <p className="text-[11px] text-slate-400 leading-relaxed">
                    {tf("scanWithAPhoneCameraTo", "Pindai dengan kamera ponsel untuk langsung membuka video{value1}.", { value1: t(includeTimestamp ? ` at ${startSec}s` : '', includeTimestamp ? ` pada detik ke-${startSec}` : '') })}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      triggerTextFileDownload(
                        `kurotube-qr-${video.id}.svg`,
                        qrSvg,
                        'image/svg+xml;charset=utf-8'
                      )
                    }
                    className="min-h-[38px] px-3 rounded-xl bg-[#182235] border border-[#2a3854] text-xs font-semibold text-white inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{t('Download QR SVG', 'Unduh QR SVG')}</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {tab === 'embed' && (
            <>
              {!access.allowed ? (
                <div
                  className="p-4 rounded-2xl bg-rose-950/35 border border-rose-500/35 flex items-start gap-2.5 text-xs text-rose-200"
                  data-testid="embed_disabled_notice"
                >
                  <Lock className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
                  <div>
                    <div className="font-bold">
                      {t('Embed Disabled / Restricted', 'Embed Dinonaktifkan / Dibatasi')}
                    </div>
                    <p className="text-[11px] text-rose-200/80 mt-0.5">{access.reason}</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[11px] text-slate-400 mb-1">
                        {t('Width (px)', 'Lebar (px)')}
                      </label>
                      <input
                        type="number"
                        min={280}
                        max={1920}
                        value={embedWidth}
                        onChange={(e) => setEmbedWidth(Number(e.target.value) || 640)}
                        className="w-full min-h-[38px] rounded-xl bg-[#050912] border border-[#242e44] px-2.5 text-xs text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-slate-400 mb-1">
                        {t('Height (px)', 'Tinggi (px)')}
                      </label>
                      <input
                        type="number"
                        min={180}
                        max={1080}
                        value={embedHeight}
                        onChange={(e) => setEmbedHeight(Number(e.target.value) || 360)}
                        className="w-full min-h-[38px] rounded-xl bg-[#050912] border border-[#242e44] px-2.5 text-xs text-white"
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <label className="flex items-center gap-1.5 text-xs text-slate-200 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={autoplayMuted}
                        onChange={(e) => setAutoplayMuted(e.target.checked)}
                      />
                      <span>{t('Autoplay (must be muted / muted=1)', 'Autoplay (wajib dibisukan / muted=1)')}</span>
                    </label>
                    <label className="flex items-center gap-1.5 text-xs text-slate-200 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={showControls}
                        onChange={(e) => setShowControls(e.target.checked)}
                      />
                      <span>{t('Show player controls', 'Tampilkan kontrol pemutar')}</span>
                    </label>
                  </div>

                  {(audioTracks.length > 0 || subtitleTracks.length > 0) && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {audioTracks.length > 0 && (
                        <select
                          value={selectedAudioLang}
                          onChange={(e) => setSelectedAudioLang(e.target.value)}
                          aria-label={t('Default embed audio track', 'Track audio default embed')}
                          className="min-h-[38px] rounded-xl bg-[#050912] border border-[#242e44] px-2.5 text-xs text-white"
                        >
                          <option value="">{t('Default Audio', 'Audio Default')}</option>
                          {audioTracks.map((trk) => (
                            <option key={trk.id} value={trk.language}>
                              {trk.label} ({trk.language})
                            </option>
                          ))}
                        </select>
                      )}
                      {subtitleTracks.length > 0 && (
                        <select
                          value={selectedSubLang}
                          onChange={(e) => setSelectedSubLang(e.target.value)}
                          aria-label={t('Default embed subtitle', 'Subtitle default embed')}
                          className="min-h-[38px] rounded-xl bg-[#050912] border border-[#242e44] px-2.5 text-xs text-white"
                        >
                          <option value="">{t('No Default Subtitle', 'Tanpa Subtitle Default')}</option>
                          {subtitleTracks.map((trk) => (
                            <option key={trk.id} value={trk.language}>
                              {trk.label} ({trk.language})
                            </option>
                          ))}
                        </select>
                      )}
                    </div>
                  )}

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-[11px] text-slate-400">
                      <span>{t('Iframe HTML Code', 'Kode HTML Iframe')}</span>
                      <button
                        type="button"
                        onClick={() => void copyText(iframeCode, 'iframe-html')}
                        className="text-sky-300 font-bold inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Copy className="w-3 h-3" />
                        <span>{t('Copy Iframe', 'Salin Iframe')}</span>
                      </button>
                    </div>
                    <textarea
                      readOnly
                      rows={3}
                      value={iframeCode}
                      className="w-full rounded-xl bg-[#050912] border border-[#242e44] p-2.5 text-[11px] font-mono text-emerald-200"
                    />
                    <div className="text-[10px] text-slate-400 truncate">
                      {t('Embed URL', 'URL Embed')}: {embedUrl}
                    </div>
                  </div>
                </div>
              )}
            </>
          )}

          {tab === 'social' && (
            <div className="space-y-3">
              <div className="p-3 rounded-2xl bg-[#0e1422] border border-[#1f293d] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white">
                    {t('oEmbed 1.0 Endpoint Response', 'Respons Endpoint oEmbed 1.0')}
                  </span>
                  <button
                    type="button"
                    onClick={() => void copyText(oembedJson, 'oembed-json')}
                    className="text-[11px] text-sky-300 font-bold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Copy className="w-3 h-3" />
                    <span>{t('Copy JSON', 'Salin JSON')}</span>
                  </button>
                </div>
                <pre className="p-2 rounded-xl bg-black/60 border border-[#182133] text-[10px] font-mono text-emerald-200 max-h-44 overflow-auto">
                  {oembedJson || t('Loading oEmbed...', 'Memuat oEmbed...')}
                </pre>
              </div>

              {socialMeta && (
                <div className="p-3 rounded-2xl bg-[#0e1422] border border-[#1f293d] space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white">Open Graph &amp; Twitter/X Meta Tags</span>
                    <button
                      type="button"
                      onClick={() => void copyText(socialMeta.metaTagsHtml, 'og-tags')}
                      className="text-[11px] text-sky-300 font-bold inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Copy className="w-3 h-3" />
                      <span>{t('Copy HTML Tags', 'Salin Tag HTML')}</span>
                    </button>
                  </div>
                  <pre className="p-2 rounded-xl bg-black/60 border border-[#182133] text-[10px] font-mono text-sky-200 max-h-40 overflow-auto">
                    {socialMeta.metaTagsHtml}
                  </pre>
                  <p className="text-[10px] text-amber-200 leading-relaxed">
                    {socialMeta.crawlerLimitationNote}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
