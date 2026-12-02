import React, { useState } from 'react';
import { Check, Copy, Download, FileCode2, Lock, Rss, X } from 'lucide-react';
import { RssFeedFormat, RssFeedTargetType } from '../../types';
import { buildFeedEndpointUrl, generateFeedXml } from '../../services/feedPortabilityService';
import { triggerTextFileDownload } from '../../utils/libraryPortability';
import { useToastStore } from '../../store/useToastStore';
import { soundManager } from '../../services/soundManager';
import { useT } from '../../i18n';

interface FeedSubscribeControlProps {
  targetType: RssFeedTargetType;
  targetId: string;
  targetTitle?: string;
  isPrivateOrUnlisted?: boolean;
  compact?: boolean;
  className?: string;
}

export const FeedSubscribeControl: React.FC<FeedSubscribeControlProps> = ({
  targetType,
  targetId,
  targetTitle = 'Feed',
  isPrivateOrUnlisted = false,
  compact = false,
  className = '',
}) => {
  const { t, tf } = useT();
  const addToast = useToastStore((s) => s.addToast);
  const [open, setOpen] = useState(false);
  const [format, setFormat] = useState<RssFeedFormat>('rss');
  const [xmlPreview, setXmlPreview] = useState('');
  const [etag, setEtag] = useState('');
  const [totalItems, setTotalItems] = useState(0);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!targetId) return null;

  if (isPrivateOrUnlisted) {
    return (
      <span
        className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[#0e1526] border border-[#242e44] text-[11px] font-semibold text-slate-400 ${className}`}
        title={t('RSS/Atom feeds are only available for public collections', 'Feed RSS/Atom hanya tersedia untuk koleksi publik')}
      >
        <Lock className="w-3.5 h-3.5 text-slate-500 shrink-0" />
        <span>{t('Private Feed', 'Feed Privat')}</span>
      </span>
    );
  }

  const endpointUrl = buildFeedEndpointUrl({
    targetType,
    targetId,
    format,
  });

  const loadPreview = async (nextFmt: RssFeedFormat) => {
    setLoading(true);
    try {
      const res = await generateFeedXml({
        targetType,
        targetId,
        format: nextFmt,
        page: 1,
        limit: 25,
      });
      if (res.status !== 200) {
        addToast(res.error || t('Feed is unavailable.', 'Feed tidak tersedia.'), 'warning');
        setXmlPreview('');
      } else {
        setXmlPreview(res.xml);
        setEtag(res.etag);
        setTotalItems(res.totalItems);
      }
    } catch (err: any) {
      addToast(err?.message || t('Failed to load XML feed.', 'Gagal memuat feed XML.'), 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleOpen = () => {
    setOpen(true);
    void loadPreview(format);
  };

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard?.writeText(endpointUrl);
      setCopied(true);
      soundManager.playConfirm();
      addToast(tf("feedUrlCopied", "URL feed {format} disalin", { format: format.toUpperCase() }), 'success');
      setTimeout(() => setCopied(false), 1800);
    } catch {
      addToast(t('Copy URL manually from the field.', 'Salin URL secara manual dari kolom.'), 'info');
    }
  };

  const handleDownloadXml = async () => {
    let xml = xmlPreview;
    if (!xml) {
      const res = await generateFeedXml({ targetType, targetId, format });
      if (res.status !== 200) {
        addToast(res.error || t('Failed to download feed.', 'Gagal mengunduh feed.'), 'error');
        return;
      }
      xml = res.xml;
    }
    triggerTextFileDownload(
      `kurotube-${targetType}-${targetId}-${format}.xml`,
      xml,
      format === 'atom' ? 'application/atom+xml;charset=utf-8' : 'application/rss+xml;charset=utf-8'
    );
    soundManager.playConfirm();
    addToast(tf("xmlFileDownloaded", "Berkas {format} XML diunduh", { format: format.toUpperCase() }), 'success');
  };

  return (
    <>
      <button
        type="button"
        onClick={handleOpen}
        data-sfx="regular"
        data-testid={`feed_subscribe_btn_${targetType}_${targetId}`}
        aria-label={tf("subscribeRssOrAtomFor", "Langganan RSS atau Atom untuk {targetTitle}", { targetTitle })}
        className={`inline-flex items-center justify-center gap-1.5 min-h-[40px] ${
          compact ? 'px-2.5' : 'px-3.5'
        } rounded-xl bg-[#121928] hover:bg-[#192338] border border-[#2a3854] hover:border-amber-400/50 text-xs font-bold text-amber-200 transition-colors cursor-pointer ${className}`}
      >
        <Rss className="w-3.5 h-3.5 text-amber-400 shrink-0" />
        <span>{compact ? 'RSS/Atom' : 'RSS / Atom Feed'}</span>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[120] bg-black/80 flex items-end sm:items-center justify-center p-0 sm:p-4 font-['KuroFont']"
          onClick={() => setOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={tf("rssAtomFeed", "Feed RSS & Atom {targetTitle}", { targetTitle })}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-t-3xl sm:rounded-3xl bg-[#0c1220] border border-[#24324d] p-4 sm:p-5 space-y-4 max-h-[88vh] overflow-y-auto shadow-2xl"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h2 className="text-sm sm:text-base font-black text-white flex items-center gap-2">
                  <Rss className="w-4 h-4 text-amber-400 shrink-0" />
                  <span className="truncate">{t('RSS 2.0 & Atom 1.0 Feed', 'Feed RSS 2.0 & Atom 1.0')}</span>
                </h2>
                <p className="text-[11px] text-slate-400 mt-0.5 truncate">
                  {targetTitle} • {t('Public moderation-approved content only', 'Hanya konten publik yang lolos moderasi')}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={t('Close feed dialog', 'Tutup dialog feed')}
                className="w-9 h-9 rounded-full bg-[#151e33] text-slate-300 flex items-center justify-center cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {(['rss', 'atom'] as RssFeedFormat[]).map((fmt) => (
                <button
                  key={fmt}
                  type="button"
                  onClick={() => {
                    setFormat(fmt);
                    void loadPreview(fmt);
                  }}
                  className={`min-h-[40px] rounded-xl border text-xs font-bold cursor-pointer ${
                    format === fmt
                      ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                      : 'bg-[#111827] border-[#242e44] text-slate-300'
                  }`}
                >
                  {fmt === 'rss' ? 'RSS 2.0 + Media RSS' : 'Atom 1.0 + Media'}
                </button>
              ))}
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-300">{t('Public Feed URL', 'URL Feed Publik')}</label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  readOnly
                  value={endpointUrl}
                  aria-label={t('Feed URL', 'URL Feed')}
                  className="flex-1 min-w-0 min-h-[40px] rounded-xl bg-[#070b14] border border-[#242e44] px-2.5 text-[11px] font-mono text-sky-300"
                />
                <button
                  type="button"
                  onClick={handleCopyUrl}
                  className="min-h-[40px] px-3 rounded-xl bg-[#182238] border border-[#2a3854] text-xs font-bold text-white inline-flex items-center gap-1.5 cursor-pointer shrink-0"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? t('Copied', 'Disalin') : t('Copy', 'Salin')}</span>
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
              <span>{tf("totalPublicItems", "Total item publik: {totalItems}", { totalItems })}</span>
              {etag && <span className="font-mono text-slate-500">ETag: {etag}</span>}
            </div>

            <div className="space-y-1.5">
              <div className="text-[11px] font-bold text-slate-300 flex items-center gap-1.5">
                <FileCode2 className="w-3.5 h-3.5 text-[#38bdf8]" />
                <span>{tf("xmlPreview", "Pratinjau XML ({format})", { format: format.toUpperCase() })}</span>
              </div>
              <pre className="p-3 rounded-xl bg-[#070b14] border border-[#1f293d] text-[10px] font-mono text-slate-300 max-h-52 overflow-auto whitespace-pre-wrap break-all">
                {loading
                  ? t('Loading XML feed...', 'Memuat feed XML...')
                  : xmlPreview || t('No public items available for this feed yet.', 'Belum ada item publik untuk feed ini.')}
              </pre>
            </div>

            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={handleDownloadXml}
                className="min-h-[42px] px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#050811] text-xs font-black inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{tf("downloadXml", "Unduh .{format}.xml", { format })}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
