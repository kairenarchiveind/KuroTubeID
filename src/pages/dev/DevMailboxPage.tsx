import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  Database,
  Inbox,
  KeyRound,
  Mail,
  MailOpen,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { idbGetAll, idbDelete, idbClear } from '../../services/local/indexedDb';
import { SimulatedEmail } from '../../services/types';
import { useToastStore } from '../../store/useToastStore';
import { soundManager } from '../../services/soundManager';
import { logger } from '../../utils/logger';
import { getIntlLocale, useT } from '../../i18n';

const DevMailboxPageInner: React.FC = () => {
  const navigate = useNavigate();
  const { language, t, tf } = useT();
  const locale = getIntlLocale(language);
  const addToast = useToastStore((s) => s.addToast);
  const mountedRef = useRef(true);

  const [emails, setEmails] = useState<SimulatedEmail[]>([]);
  const [selectedEmail, setSelectedEmail] = useState<SimulatedEmail | null>(null);

  const loadEmails = useCallback(async () => {
    try {
      const list = await idbGetAll<SimulatedEmail>('dev_mailbox');
      if (!mountedRef.current) return;
      const safeList = Array.isArray(list) ? [...list] : [];
      safeList.sort((a, b) => new Date(b.sentAt).getTime() - new Date(a.sentAt).getTime());
      setEmails(safeList);
      setSelectedEmail((prev) => {
        if (safeList.length === 0) return null;
        if (prev && safeList.some((m) => m.id === prev.id)) return prev;
        return safeList[0];
      });
    } catch (e) {
      logger.error('DevMailboxPage', 'Failed loading mailbox messages', { err: e });
    }
  }, []);

  useEffect(() => {
    mountedRef.current = true;
    loadEmails();

    let interval: number | null = null;
    const startPolling = () => {
      if (interval !== null) window.clearInterval(interval);
      if (typeof document === 'undefined' || !document.hidden) {
        interval = window.setInterval(loadEmails, 2000);
      }
    };

    const handleVisibility = () => {
      if (document.hidden) {
        if (interval !== null) {
          window.clearInterval(interval);
          interval = null;
        }
      } else {
        loadEmails();
        startPolling();
      }
    };

    startPolling();
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', handleVisibility);
    }

    return () => {
      mountedRef.current = false;
      if (interval !== null) window.clearInterval(interval);
      if (typeof document !== 'undefined') {
        document.removeEventListener('visibilitychange', handleVisibility);
      }
    };
  }, [loadEmails]);

  const handleDelete = useCallback(
    async (id: string, e: React.MouseEvent) => {
      e.stopPropagation();
      await idbDelete('dev_mailbox', id);
      soundManager.playCancel();
      if (!mountedRef.current) return;
      setSelectedEmail((prev) => (prev?.id === id ? null : prev));
      loadEmails();
      addToast(t('Email deleted', 'Email dihapus'), 'info');
    },
    [loadEmails, addToast, t]
  );

  const handleClearAll = useCallback(async () => {
    await idbClear('dev_mailbox');
    soundManager.playCancel();
    if (!mountedRef.current) return;
    setEmails([]);
    setSelectedEmail(null);
    addToast(t('Mailbox cleared', 'Mailbox dibersihkan'), 'info');
  }, [addToast, t]);

  const handleGoInspector = useCallback(() => navigate('/dev/data'), [navigate]);

  return (
    <div className="min-h-screen w-full min-w-0 bg-[#00040C] text-slate-100 pb-24 font-['KuroFont'] select-none overflow-x-hidden">
      {/* Sticky Compact Header */}
      <div className="sticky top-0 z-30 flex items-center justify-between gap-2 px-3 py-2.5 bg-[#00040C]/95 border-b border-[#192338]">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            data-sfx="navigation"
            onClick={() => navigate(-1)}
            aria-label={t('Back', 'Kembali')}
            className="kuro-press p-1.5 rounded-full hover:bg-white/10 transition-colors text-slate-200 cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-5 h-5" strokeWidth={2.2} />
          </button>

          <div className="w-8 h-8 rounded-xl bg-amber-500/15 border border-amber-500/35 text-amber-300 flex items-center justify-center shrink-0">
            <Inbox className="w-4 h-4" strokeWidth={2.2} />
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <h1 className="text-sm sm:text-base font-black text-white truncate">
                {t('Dev Mailbox', 'Dev Mailbox')}
              </h1>
              <span className="px-1.5 py-0.5 rounded text-[9px] font-extrabold bg-amber-500/15 text-amber-300 border border-amber-500/35 shrink-0">
                DEV
              </span>
            </div>
            <p className="text-[11px] text-slate-400 truncate">
              {t('Simulated verification & password reset emails', 'Simulasi email verifikasi & reset sandi')}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            data-sfx="navigation"
            onClick={handleGoInspector}
            className="kuro-press px-2.5 py-1.5 rounded-xl bg-[#11192b] hover:bg-[#17233b] border border-[#243454] text-xs font-bold text-[#38bdf8] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <Database className="w-3.5 h-3.5" strokeWidth={2.2} />
            <span className="hidden xs:inline sm:inline">Data</span>
          </button>

          <button
            type="button"
            data-sfx="none"
            onClick={handleClearAll}
            disabled={emails.length === 0}
            aria-label={t('Clear mailbox', 'Bersihkan mailbox')}
            className="kuro-press px-2.5 py-1.5 rounded-xl bg-rose-950/40 border border-rose-500/40 hover:bg-rose-900/50 text-xs font-bold text-rose-300 disabled:opacity-40 inline-flex items-center gap-1 cursor-pointer transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" strokeWidth={2.2} />
            <span>{t('Clear', 'Bersihkan')}</span>
          </button>
        </div>
      </div>

      {/* Main Mailbox Grid */}
      <div className="w-full min-w-0 max-w-lg mx-auto px-3 pt-3 grid grid-cols-1 gap-3">
        {/* Email List Column */}
        <div className="min-w-0 bg-[#0b1120] border border-[#1b253c] rounded-2xl p-2.5 flex flex-col max-h-[260px]">
          <div className="flex items-center justify-between text-xs text-slate-400 px-1 pb-2 mb-2 border-b border-[#192338] shrink-0">
            <span className="font-semibold">{tf("inbox", "Kotak Masuk ({emailsCount})", { emailsCount: emails.length })}</span>
            <span className="text-[10px] text-emerald-400 font-semibold">{t('Auto-sync', 'Sinkron otomatis')}</span>
          </div>

          <div className="flex-1 overflow-y-auto space-y-2">
            {emails.length === 0 ? (
              <div className="py-8 px-4 flex flex-col items-center justify-center text-center">
                <div className="w-11 h-11 rounded-2xl bg-[#121a2d] border border-[#21304f] text-slate-400 flex items-center justify-center mb-2.5">
                  <MailOpen className="w-5 h-5" strokeWidth={2} />
                </div>
                <p className="font-bold text-xs text-slate-200">{t('Inbox Empty', 'Kotak Masuk Kosong')}</p>
                <p className="text-[11px] text-slate-500 mt-1 max-w-[230px]">
                  {t(
                    'Local verification or password reset emails will appear here.',
                    'Email verifikasi atau reset sandi lokal akan muncul di sini.'
                  )}
                </p>
              </div>
            ) : (
              emails.map((mail) => {
                const isSelected = selectedEmail?.id === mail.id;
                const isVerif = mail.type === 'verification';
                return (
                  <div
                    key={mail.id}
                    data-sfx="regular"
                    onClick={() => setSelectedEmail(mail)}
                    className={`kuro-compact-row p-3 rounded-xl border cursor-pointer transition-colors ${
                      isSelected
                        ? 'bg-[#162138] border-[#2596be]'
                        : 'bg-[#080d18] border-[#172036] hover:border-[#253352]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span
                        className={`text-[10px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wide ${
                          isVerif
                            ? 'bg-sky-500/15 text-sky-300 border border-sky-500/30'
                            : 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                        }`}
                      >
                        {isVerif ? t('Verification', 'Verifikasi') : t('Password Reset', 'Reset Sandi')}
                      </span>
                      <span className="text-[10px] text-slate-500 shrink-0">
                        {new Date(mail.sentAt).toLocaleTimeString(locale, {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>
                    </div>

                    <h3 className="text-xs font-bold text-white truncate">{mail.subject}</h3>
                    <p className="text-[11px] text-slate-400 truncate mt-0.5">
                      {t('To:', 'Ke:')} {mail.to}
                    </p>

                    <div className="mt-2 flex items-center justify-between gap-2">
                      <span className="text-[10px] font-mono text-slate-500 truncate">
                        Token: {mail.token}
                      </span>
                      <button
                        type="button"
                        data-sfx="none"
                        onClick={(e) => handleDelete(mail.id, e)}
                        aria-label={t('Delete email', 'Hapus email')}
                        className="p-1 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-950/30 transition-colors shrink-0 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Email Viewer Column */}
        <div className="min-w-0 bg-[#0b1120] border border-[#1b253c] rounded-2xl p-3.5 flex flex-col justify-between overflow-y-auto">
          {selectedEmail ? (
            <div className="space-y-3.5">
              <div className="border-b border-[#192338] pb-3">
                <div className="flex items-start justify-between gap-2 flex-wrap">
                  <h2 className="text-sm sm:text-base font-black text-white leading-snug">
                    {selectedEmail.subject}
                  </h2>
                  <span className="text-[10px] text-slate-400 shrink-0">
                    {new Date(selectedEmail.sentAt).toLocaleString(locale)}
                  </span>
                </div>
                <div className="mt-2 text-[11px] text-slate-300 space-y-0.5">
                  <div className="truncate">
                    <span className="text-slate-500">{t('From:', 'Dari:')}</span> noreply@kurotube.id
                  </div>
                  <div className="truncate">
                    <span className="text-slate-500">{t('To:', 'Kepada:')}</span>{' '}
                    <span className="text-[#38bdf8] font-bold">{selectedEmail.to}</span>
                  </div>
                </div>
              </div>

              {/* Email Body Card */}
              <div className="bg-[#060911] border border-[#162036] rounded-xl p-3.5 sm:p-4 text-xs space-y-3">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-lg bg-[#2596be]/20 border border-[#38bdf8]/40 text-[#38bdf8] flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-3.5 h-3.5" />
                  </div>
                  <span className="font-black text-white tracking-wide text-xs">
                    KuroTube Security
                  </span>
                </div>

                <p className="text-slate-300 leading-relaxed">
                  {selectedEmail.type === 'verification'
                    ? t(
                        'Local account verification email. Use the token or button below to continue.',
                        'Email verifikasi akun lokal. Gunakan token atau tombol di bawah untuk melanjutkan.'
                      )
                    : t(
                        'Local account password reset request. Click the button below to reset your password.',
                        'Permintaan reset kata sandi akun lokal. Klik tombol di bawah untuk mengatur ulang sandi.'
                      )}
                </p>

                <div className="p-3 bg-[#0e1526] border border-[#2596be]/30 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                  <div className="min-w-0">
                    <span className="text-[10px] text-slate-400 block">{t('Token Code', 'Kode Token')}</span>
                    <code className="text-xs font-mono font-bold text-[#38bdf8] break-all">
                      {selectedEmail.token}
                    </code>
                  </div>

                  <a
                    href={selectedEmail.link}
                    data-sfx="navigation"
                    className="kuro-press w-full sm:w-auto px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#2596be] to-[#38bdf8] text-white font-bold text-xs text-center inline-flex items-center justify-center gap-1.5 shadow-md shrink-0"
                  >
                    {selectedEmail.type === 'verification' ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{t('Verify Account', 'Verifikasi Akun')}</span>
                      </>
                    ) : (
                      <>
                        <KeyRound className="w-3.5 h-3.5" />
                        <span>{t('Reset Password', 'Reset Sandi')}</span>
                      </>
                    )}
                  </a>
                </div>

                <div className="text-[10px] text-slate-500">
                  {t('Link:', 'Tautan:')}{' '}
                  <span className="text-slate-400 font-mono break-all select-text">
                    {selectedEmail.link}
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center text-slate-500 py-10">
              <div className="w-11 h-11 rounded-2xl bg-[#121a2d] border border-[#21304f] text-slate-400 flex items-center justify-center mb-2.5">
                <Mail className="w-5 h-5" strokeWidth={2} />
              </div>
              <p className="text-xs font-bold text-slate-300">{t('Select an email to read', 'Pilih email untuk membaca isi')}</p>
            </div>
          )}

          <div className="pt-3 mt-3 border-t border-[#162036] text-[10px] text-slate-500 flex justify-between items-center gap-2">
            <span>Local Mailbox</span>
            <span>KuroTube Dev Tools</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export const DevMailboxPage = React.memo(DevMailboxPageInner);
