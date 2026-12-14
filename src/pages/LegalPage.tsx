import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, BookOpen, HelpCircle, Printer, ShieldCheck } from 'lucide-react';
import {
  LEGAL_DOCUMENTS,
  LEGAL_DOCUMENTS_VERSION,
  LEGAL_LAST_UPDATED_ISO,
} from '../config/legal';
import { useAppStore } from '../store/useAppStore';
import { tx, txf } from '../i18n';
import { getLocaleLegal, normalizeLanguage } from '../i18n/localeRegistry';
import { Button } from '../components/common/Button';

export const LegalPage: React.FC<{ docType: 'terms' | 'privacy' | 'guidelines' }> = ({
  docType,
}) => {
  const navigate = useNavigate();
  const lang = useAppStore((s) => s.language);
  const normLang = normalizeLanguage(lang);
  const spec = LEGAL_DOCUMENTS[docType];
  const locDoc = (getLocaleLegal(normLang) as Record<string, any>)?.[docType];
  const t = (en: string, idText: string) => tx(lang, en, idText);

  const docTitle = locDoc?.title || spec.titleEn;
  const docSubtitle = locDoc?.subtitle || spec.subtitleEn;

  return (
    <article className="w-full min-w-0 max-w-3xl mx-auto px-3 sm:px-6 py-5 pb-24 space-y-5 font-['KuroFont',sans-serif]">
      {/* Sticky Segmented Policy Bar */}
      <div className="sticky top-0 z-20 -mx-3 sm:-mx-6 px-3 sm:px-6 py-2.5 bg-[#00040C]/90 backdrop-blur-md border-b border-[#242e44]/80 flex flex-wrap items-center justify-between gap-2.5 print:hidden">
        <div className="flex items-center gap-2">
          <Button variant="secondary" size="sm" onClick={() => navigate(-1)}>
            <ArrowLeft className="w-4 h-4" />
            {t('Back', 'Kembali')}
          </Button>
          <Link
            to="/help"
            className="min-h-[36px] px-3 py-1.5 rounded-xl bg-[#141824] border border-[#242e44] hover:border-[#38bdf8]/60 text-xs font-semibold text-[#38bdf8] inline-flex items-center gap-1.5"
          >
            <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">{t('Help Center', 'Pusat Bantuan')}</span>
          </Link>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <div className="inline-flex items-center p-1 rounded-xl bg-[#141824] border border-[#242e44] gap-1">
            <Link
              to="/terms"
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                docType === 'terms' ? 'bg-[#2596be] text-white' : 'text-slate-300 hover:text-white'
              }`}
            >
              {t('Terms', 'Ketentuan')}
            </Link>
            <Link
              to="/privacy"
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                docType === 'privacy' ? 'bg-[#2596be] text-white' : 'text-slate-300 hover:text-white'
              }`}
            >
              {t('Privacy', 'Privasi')}
            </Link>
            <Link
              to="/guidelines"
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                docType === 'guidelines' ? 'bg-[#2596be] text-white' : 'text-slate-300 hover:text-white'
              }`}
            >
              {t('Guidelines', 'Pedoman')}
            </Link>
          </div>

          <Button variant="ghost" size="sm" onClick={() => window.print()}>
            <Printer className="w-4 h-4" />
            <span className="hidden sm:inline">{t('Print', 'Cetak')}</span>
          </Button>
        </div>
      </div>

      <header className="rounded-3xl border border-[#242e44] bg-gradient-to-br from-[#162036] via-[#141824] to-[#0e121a] p-5 sm:p-7 space-y-2.5 shadow-xl">
        <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#38bdf8]">
          <ShieldCheck className="w-4 h-4" aria-hidden="true" />
          <span>
            {txf(lang, "versionUpdated", "Versi {value1} · Diperbarui {value2}", { value1: LEGAL_DOCUMENTS_VERSION, value2: LEGAL_LAST_UPDATED_ISO })}
          </span>
        </div>
        <h1 tabIndex={-1} className="text-2xl sm:text-3xl font-extrabold text-white focus:outline-none">
          {docTitle}
        </h1>
        <p className="text-sm text-slate-300 leading-relaxed">
          {docSubtitle}
        </p>
      </header>

      {/* Pill-chip Table of Contents */}
      <nav
        aria-label={t('Document table of contents', 'Daftar isi dokumen')}
        className="rounded-2xl border border-[#242e44] bg-[#0e121a] p-4 space-y-2.5"
      >
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
          <BookOpen className="w-3.5 h-3.5 text-[#38bdf8]" aria-hidden="true" />
          <span>{t('Quick Jump', 'Daftar Isi Cepat')}</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {spec.sections.map((sec, idx) => {
            const locSec = locDoc?.sections?.[sec.id];
            const secHeading = locSec?.heading || sec.headingEn;
            return (
              <a
                key={sec.id}
                href={`#legal-${sec.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById(`legal-${sec.id}`)?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-3 py-1.5 rounded-xl bg-[#141824] border border-[#242e44] hover:border-[#38bdf8]/60 text-xs font-semibold text-slate-200 hover:text-[#38bdf8] transition-colors"
              >
                {idx + 1}. {secHeading}
              </a>
            );
          })}
        </div>
      </nav>

      <div className="space-y-4">
        {spec.sections.map((sec, idx) => {
          const locSec = locDoc?.sections?.[sec.id];
          const secHeading = locSec?.heading || sec.headingEn;
          const secParagraphs: string[] =
            Array.isArray(locSec?.paragraphs) && locSec.paragraphs.length > 0
              ? locSec.paragraphs
              : sec.paragraphsEn;
          return (
            <section
              key={sec.id}
              id={`legal-${sec.id}`}
              className="rounded-2xl border border-[#242e44] bg-[#141824]/90 p-5 sm:p-6 space-y-3"
            >
              <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-lg bg-[#2596be]/20 border border-[#38bdf8]/40 text-[#38bdf8] text-xs font-black flex items-center justify-center shrink-0">
                  {idx + 1}
                </span>
                <span>{secHeading}</span>
              </h2>
              {secParagraphs.map((p, pIdx) => (
                <p key={pIdx} className="text-sm leading-relaxed text-slate-300">
                  {p}
                </p>
              ))}
            </section>
          );
        })}
      </div>

      {/* Footer Back to Help & Policy Settings */}
      <footer className="rounded-2xl border border-[#242e44] bg-[#0e121a] p-4 flex flex-wrap items-center justify-between gap-3 print:hidden">
        <span className="text-xs text-slate-400">
          {t('Questions about this policy? Contact KuroTube Support.', 'Ada pertanyaan tentang kebijakan ini? Hubungi Dukungan KuroTube.')}
        </span>
        <div className="flex flex-wrap items-center gap-2">
          <Link
            to="/help"
            className="px-3 py-1.5 rounded-xl bg-[#141824] border border-[#242e44] hover:border-[#38bdf8]/60 text-xs font-semibold text-[#38bdf8]"
          >
            {t('Help Center', 'Pusat Bantuan')}
          </Link>
          <Link
            to="/settings/help-and-policy"
            className="px-3 py-1.5 rounded-xl bg-[#2596be] text-white text-xs font-semibold"
          >
            {t('Help & Policy Settings', 'Pengaturan Bantuan & Kebijakan')}
          </Link>
        </div>
      </footer>
    </article>
  );
};
