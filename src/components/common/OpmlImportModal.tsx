import React, { useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  FileUp,
  RefreshCw,
  ShieldAlert,
  Upload,
  X,
} from 'lucide-react';
import {
  executeOpmlImport,
  OpmlImportExecutionResult,
  OpmlPreviewSummary,
  previewOpmlImport,
} from '../../services/feedPortabilityService';
import { OpmlImportPreviewItem } from '../../types';
import { useToastStore } from '../../store/useToastStore';
import { soundManager } from '../../services/soundManager';
import { useT } from '../../i18n';

interface OpmlImportModalProps {
  open: boolean;
  followedChannelIds: string[];
  onClose: () => void;
  onImported: () => void;
}

export const OpmlImportModal: React.FC<OpmlImportModalProps> = ({
  open,
  followedChannelIds,
  onClose,
  onImported,
}) => {
  const { t, tf } = useT();
  const addToast = useToastStore((s) => s.addToast);
  const fileRef = useRef<HTMLInputElement>(null);

  const [rawXml, setRawXml] = useState('');
  const [preview, setPreview] = useState<OpmlPreviewSummary | null>(null);
  const [execResult, setExecResult] = useState<OpmlImportExecutionResult | null>(null);
  const [busy, setBusy] = useState(false);
  const [parseError, setParseError] = useState<string | null>(null);

  if (!open) return null;

  const handleAnalyze = async (textToParse: string) => {
    setParseError(null);
    setExecResult(null);
    setPreview(null);
    if (!textToParse.trim()) {
      setParseError(t('Select an OPML file or paste OPML XML contents first.', 'Pilih berkas OPML atau tempel isi XML OPML terlebih dahulu.'));
      return;
    }
    setBusy(true);
    try {
      const summary = await previewOpmlImport(textToParse, followedChannelIds);
      setPreview(summary);
    } catch (err: any) {
      setParseError(err?.message || t('Invalid OPML file or blocked by security check.', 'Berkas OPML tidak valid atau ditolak pemeriksaan keamanan.'));
    } finally {
      setBusy(false);
    }
  };

  const handlePickFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const txt = await file.text();
      setRawXml(txt);
      await handleAnalyze(txt);
    } catch (err: any) {
      setParseError(err?.message || t('Failed to read OPML file.', 'Gagal membaca berkas OPML.'));
    }
  };

  const handleConfirmImport = async (itemsOverride?: OpmlImportPreviewItem[]) => {
    const targetItems = itemsOverride || preview?.items || [];
    if (targetItems.length === 0 || busy) return;
    setBusy(true);
    try {
      const res = await executeOpmlImport(targetItems);
      setExecResult(res);
      soundManager.playConfirm();
      addToast(
        tf("opmlImportFollowedDuplicateFailed", "Impor OPML: +{subscribedCount} diikuti, {duplicateCount} duplikat, {failedCount} gagal", { subscribedCount: res.subscribedCount, duplicateCount: res.duplicateCount, failedCount: res.failedCount }),
        res.failedCount > 0 ? 'warning' : 'success'
      );
      if (res.subscribedCount > 0) {
        onImported();
      }
    } catch (err: any) {
      addToast(err?.message || t('Failed to run OPML import.', 'Gagal menjalankan impor OPML.'), 'error');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[130] bg-black/80 flex items-end sm:items-center justify-center p-0 sm:p-4 font-['KuroFont']"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={t('OPML 2.0 Subscription Import', 'Impor Langganan OPML 2.0')}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl rounded-t-3xl sm:rounded-3xl bg-[#0c1220] border border-[#24324d] p-4 sm:p-5 space-y-4 max-h-[88vh] overflow-y-auto shadow-2xl"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-sm sm:text-base font-black text-white flex items-center gap-2">
              <FileUp className="w-4 h-4 text-[#38bdf8]" />
              <span>{t('Import OPML 2.0 Subscriptions (With Preview)', 'Impor Langganan OPML 2.0 (Dengan Pratinjau)')}</span>
            </h2>
            <p className="text-[11px] text-slate-400 mt-0.5">
              {tf("xxeAntiSsrfValidationActiveMax", "Validasi XXE & anti-SSRF aktif • Maksimal {value1} outline per impor", { value1: preview?.maxLimit ?? 200 })}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('Close OPML import modal', 'Tutup modal impor OPML')}
            className="w-9 h-9 rounded-full bg-[#151e33] text-slate-300 flex items-center justify-center cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="min-h-[42px] px-3.5 rounded-xl bg-[#182238] hover:bg-[#1f2d49] border border-[#2a3854] text-xs font-bold text-white inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5 text-[#38bdf8]" />
            <span>{t('Choose .opml / .xml File', 'Pilih Berkas .opml / .xml')}</span>
          </button>
          <input
            ref={fileRef}
            type="file"
            accept=".opml,.xml,text/xml,application/xml"
            onChange={handlePickFile}
            className="sr-only"
          />
          <button
            type="button"
            disabled={busy || !rawXml.trim()}
            onClick={() => handleAnalyze(rawXml)}
            className="min-h-[42px] px-3.5 rounded-xl bg-[#2596be]/20 border border-[#38bdf8]/40 text-xs font-bold text-[#38bdf8] cursor-pointer disabled:opacity-45"
          >
            {t('Preview XML', 'Pratinjau XML')}
          </button>
        </div>

        <textarea
          rows={4}
          value={rawXml}
          onChange={(e) => setRawXml(e.target.value)}
          placeholder={t(
            'Paste OPML 2.0 file contents here (e.g. <opml version="2.0"><body><outline ... /></body></opml>)',
            'Tempel isi berkas OPML 2.0 di sini (misal: <opml version="2.0"><body><outline ... /></body></opml>)'
          )}
          aria-label={t('OPML XML Contents', 'Isi XML OPML')}
          className="w-full rounded-xl bg-[#070b14] border border-[#242e44] p-2.5 text-[11px] font-mono text-white resize-y"
        />

        {parseError && (
          <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/40 text-xs text-rose-200 flex items-start gap-2">
            <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{parseError}</span>
          </div>
        )}

        {preview && (
          <div className="space-y-3">
            <div className="grid grid-cols-4 gap-1.5 text-center">
              <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
                <div className="text-sm font-black text-emerald-300">{preview.readyCount}</div>
                <div className="text-[10px] text-slate-300">{t('Ready', 'Siap Ikuti')}</div>
              </div>
              <div className="p-2 rounded-xl bg-sky-500/10 border border-sky-500/30">
                <div className="text-sm font-black text-sky-300">{preview.duplicateCount}</div>
                <div className="text-[10px] text-slate-300">{t('Duplicate', 'Duplikat')}</div>
              </div>
              <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/30">
                <div className="text-sm font-black text-amber-300">{preview.unresolvedCount}</div>
                <div className="text-[10px] text-slate-300">{t('Unmatched', 'Tidak Cocok')}</div>
              </div>
              <div className="p-2 rounded-xl bg-rose-500/10 border border-rose-500/30">
                <div className="text-sm font-black text-rose-300">{preview.invalidCount}</div>
                <div className="text-[10px] text-slate-300">{t('Blocked URL', 'URL Ditolak')}</div>
              </div>
            </div>

            {preview.truncatedCount > 0 && (
              <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/35 text-[11px] text-amber-200 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>
                  {tf("extraOutlinesExceededTheLimitAnd", "{truncatedCount} outline tambahan melewati batas {maxLimit} dan dilewati.", { truncatedCount: preview.truncatedCount, maxLimit: preview.maxLimit })}
                </span>
              </div>
            )}

            <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
              {preview.items.map((item) => (
                <div
                  key={`${item.index}-${item.title}`}
                  className="p-2.5 rounded-xl bg-[#111827] border border-[#242e44] flex items-center justify-between gap-2 text-xs"
                >
                  <div className="min-w-0">
                    <div className="font-bold text-white truncate">
                      {item.resolvedChannelName || item.title}
                    </div>
                    <div className="text-[10px] text-slate-400 truncate">
                      {item.reason || item.feedUrl || item.htmlUrl || item.handle || t('Ready to add', 'Siap ditambahkan')}
                    </div>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                      item.status === 'ready'
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : item.status === 'duplicate'
                          ? 'bg-sky-500/20 text-sky-300'
                          : item.status === 'invalid_url'
                            ? 'bg-rose-500/20 text-rose-300'
                            : 'bg-amber-500/20 text-amber-300'
                    }`}
                  >
                    {item.status === 'ready'
                      ? t('Ready', 'Siap')
                      : item.status === 'duplicate'
                        ? t('Following', 'Sudah Diikuti')
                        : item.status === 'invalid_url'
                          ? t('Blocked', 'Diblokir')
                          : t('Not Found', 'Belum Ada')}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2">
              <button
                type="button"
                disabled={busy || preview.readyCount === 0}
                onClick={() => handleConfirmImport()}
                data-testid="opml_confirm_import_btn"
                className="min-h-[42px] px-4 rounded-xl bg-gradient-to-r from-[#2596be] to-[#38bdf8] text-[#050811] text-xs font-black inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-45"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{tf("confirmImportChannels", "Konfirmasi Impor ({readyCount} Kanal)", { readyCount: preview.readyCount })}</span>
              </button>
            </div>
          </div>
        )}

        {execResult && (
          <div className="p-3 rounded-2xl bg-[#111827] border border-[#24324d] space-y-2 text-xs">
            <div className="font-bold text-white">
              {tf("importResultSucceededDuplicateFailed", "Hasil Impor: {subscribedCount} berhasil • {duplicateCount} duplikat • {failedCount} gagal", { subscribedCount: execResult.subscribedCount, duplicateCount: execResult.duplicateCount, failedCount: execResult.failedCount })}
            </div>
            {execResult.retryableFailedItems.length > 0 && (
              <button
                type="button"
                disabled={busy}
                onClick={() => handleConfirmImport(execResult.retryableFailedItems)}
                className="min-h-[38px] px-3 rounded-xl bg-amber-500/20 border border-amber-400/50 text-amber-200 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>{tf("retryFailedItems", "Coba Lagi {retryableFailedItemsCount} Item Gagal", { retryableFailedItemsCount: execResult.retryableFailedItems.length })}</span>
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
