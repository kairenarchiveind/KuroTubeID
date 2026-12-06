import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Calendar,
  Copy,
  ExternalLink,
  Globe,
  Link2,
  MapPin,
  TrendingUp,
  Users,
} from 'lucide-react';
import { useToastStore } from '../../store/useToastStore';
import { ExternalLinkModal } from '../common/ExternalLinkModal';
import { AnimatedBackdrop, AnimatedModalDialog } from '../common/MotionPrimitives';
import { isExternalHttpUrl, isTrustedInternalUrl } from '../../utils/socialText';
import { soundManager } from '../../services/soundManager';
import { getIntlLocale, useT } from '../../i18n';

interface ChannelLinkItem {
  title: string;
  url: string;
}

interface ChannelAboutModalProps {
  isOpen: boolean;
  onClose: () => void;
  channelTitle: string;
  handle: string;
  description: string;
  links: ChannelLinkItem[];
  subscribersCount: number;
  viewsCount: number;
  videosCount?: number;
}

const FALLBACK_LINKS_BY_LANG = {
  id: [
    { title: 'Portal Studio Resmi', url: 'https://kurotube.app/studio' },
    { title: 'Arsip Soundtrack & OST', url: 'https://kurotube.app/soundtrack' },
    { title: 'Galeri Konsep & Animasi', url: 'https://kurotube.app/gallery' },
    { title: 'Forum Komunitas Kreator', url: 'https://kurotube.app/community' },
  ],
  en: [
    { title: 'Official Studio Portal', url: 'https://kurotube.app/studio' },
    { title: 'Soundtrack & OST Archive', url: 'https://kurotube.app/soundtrack' },
    { title: 'Concept & Animation Gallery', url: 'https://kurotube.app/gallery' },
    { title: 'Creator Community Forum', url: 'https://kurotube.app/community' },
  ],
};

interface OfficialBrandMatch {
  slug: string;
  hex: string;
}

function resolveOfficialBrand(title: string, url: string): OfficialBrandMatch | null {
  const haystack = `${title} ${url}`.toLowerCase();
  if (haystack.includes('youtube') || haystack.includes('youtu.be')) {
    return { slug: 'youtube', hex: 'FF0000' };
  }
  if (
    haystack.includes('twitter') ||
    haystack.includes('x.com') ||
    /\bx\b/.test(title.toLowerCase())
  ) {
    return { slug: 'x', hex: 'FFFFFF' };
  }
  if (haystack.includes('instagram')) {
    return { slug: 'instagram', hex: 'E4405F' };
  }
  if (haystack.includes('tiktok')) {
    return { slug: 'tiktok', hex: 'FFFFFF' };
  }
  if (haystack.includes('discord')) {
    return { slug: 'discord', hex: '5865F2' };
  }
  if (haystack.includes('facebook') || haystack.includes('fb.com')) {
    return { slug: 'facebook', hex: '1877F2' };
  }
  if (haystack.includes('twitch')) {
    return { slug: 'twitch', hex: '9146FF' };
  }
  if (haystack.includes('github')) {
    return { slug: 'github', hex: 'FFFFFF' };
  }
  if (haystack.includes('spotify')) {
    return { slug: 'spotify', hex: '1DB954' };
  }
  if (haystack.includes('threads')) {
    return { slug: 'threads', hex: 'FFFFFF' };
  }
  if (haystack.includes('reddit')) {
    return { slug: 'reddit', hex: 'FF4500' };
  }
  if (haystack.includes('linkedin')) {
    return { slug: 'linkedin', hex: '0A66C2' };
  }
  if (haystack.includes('patreon')) {
    return { slug: 'patreon', hex: 'FF424D' };
  }
  if (haystack.includes('ko-fi') || haystack.includes('kofi')) {
    return { slug: 'kofi', hex: 'FF5E5B' };
  }
  return null;
}

const SocialLinkLogo: React.FC<{ title: string; url: string }> = ({ title, url }) => {
  const [hasError, setHasError] = useState(false);
  const brand = resolveOfficialBrand(title, url);

  useEffect(() => {
    setHasError(false);
  }, [title, url]);

  if (!brand || hasError) {
    const isWeb =
      title.toLowerCase().includes('web') ||
      title.toLowerCase().includes('portal') ||
      url.toLowerCase().includes('kurotube');
    return isWeb ? (
      <Globe className="w-4 h-4 text-[#38bdf8]" strokeWidth={2.2} />
    ) : (
      <Link2 className="w-4 h-4 text-slate-300" strokeWidth={2.2} />
    );
  }

  return (
    <img
      src={`https://cdn.simpleicons.org/${brand.slug}/${brand.hex}`}
      alt={title}
      loading="lazy"
      decoding="async"
      onError={() => setHasError(true)}
      className="w-5 h-5 object-contain block"
    />
  );
};

export const ChannelAboutModal: React.FC<ChannelAboutModalProps> = React.memo(
  ({
    isOpen,
    onClose,
    channelTitle,
    handle,
    description,
    links,
    subscribersCount,
    viewsCount,
  }) => {
    const addToast = useToastStore((s) => s.addToast);
    const { language, t, tf } = useT();
    const locale = getIntlLocale(language);
    const [pendingExternalUrl, setPendingExternalUrl] = useState<string | null>(null);

    useEffect(() => {
      if (!isOpen) return;
      const onKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          soundManager.playCancel();
          onClose();
        }
      };
      window.addEventListener('keydown', onKeyDown);
      return () => window.removeEventListener('keydown', onKeyDown);
    }, [isOpen, onClose]);

    const cleanHandle = handle.startsWith('@') ? handle : `@${handle}`;
    const displayLinks = links.length > 0 ? links : FALLBACK_LINKS_BY_LANG[language === 'id' ? 'id' : 'en'];
    const formattedViews = (viewsCount || 23221).toLocaleString(locale);
    const formattedSubs = (subscribersCount || 1010).toLocaleString(locale);

    const copyText = async (value: string, label: string) => {
      try {
        if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(value);
        }
      } catch {
        // ignore clipboard failure
      }
      addToast(
        tf("copiedToClipboard", "{label} disalin ke clipboard", { label }),
        'success'
      );
    };

    const modalContent = (
      <AnimatePresence>
        {isOpen && (
          <AnimatedBackdrop
            key="channel-about-overlay"
            data-sfx="cancel"
            className="fixed inset-0 z-[100] flex items-center justify-center p-0 sm:p-4 bg-black/84 font-['KuroFont'] select-none"
            onClick={onClose}
          >
            <AnimatedModalDialog
              key="channel-about-sheet"
              ariaLabel={channelTitle}
              onClick={(e) => e.stopPropagation()}
              className="w-full h-full max-w-lg bg-[#050914] rounded-none sm:rounded-3xl shadow-[0_24px_60px_rgba(0,0,0,0.85)] relative flex flex-col overflow-hidden"
            >
              {/* Top App Bar */}
              <div className="px-4 py-3 border-b border-[#162038] bg-[#070d1c] flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  data-sfx="cancel"
                  onClick={onClose}
                  aria-label={t('Back', 'Kembali')}
                  className="kuro-press w-9 h-9 rounded-full bg-[#10182b] hover:bg-[#192542] border border-[#22304f] flex items-center justify-center text-slate-200 hover:text-white transition-colors cursor-pointer shrink-0"
                >
                  <ArrowLeft className="w-4 h-4" strokeWidth={2.3} />
                </button>
                <h2 className="text-base font-black text-white tracking-tight truncate">
                  {channelTitle}
                </h2>
              </div>

              {/* Scrollable Content */}
              <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-3 pb-3 space-y-3.5">
                {/* 1. Deskripsi Section (All sentences and lists preserved as normal prose) */}
                <section className="rounded-2xl bg-[#0b1120] border border-[#19243b] p-4 space-y-3">
                  <h3 className="text-sm font-black text-white">{t('Description', 'Deskripsi')}</h3>

                  <div className="space-y-2.5 text-xs text-slate-200 leading-relaxed whitespace-pre-line break-words">
                    <p>
                      {description ||
                        t(
                          'Independent creative channel on KuroTube showcasing original animation, J-pop music videos, behind-the-scenes documentaries, and exclusive visual works.',
                          'Saluran kreatif independen di KuroTube yang menghadirkan animasi orisinal, video musik pop Jepang, dokumenter di balik layar, serta karya visual eksklusif.'
                        )}
                    </p>
                    <p className="text-slate-300">
                      {t(
                        'Language and subtitle support is available in Indonesian, English (US), English (UK), Japanese, Korean, Mandarin, Español, Français, Deutsch, Português, Arabic, Thai, Tiếng Việt, and Russian.',
                        'Dukungan bahasa dan subtitel tersedia dalam Bahasa Indonesia, English (US), English (UK), Japanese, Korean, Mandarin, Español, Français, Deutsch, Português, Arabic, Thai, Tiếng Việt, dan Russian.'
                      )}
                    </p>
                  </div>
                </section>

                {/* 2. Connected Links Section with Official Social Media Logos */}
                <section className="rounded-2xl bg-[#0b1120] border border-[#19243b] p-4 space-y-3">
                  <h3 className="text-sm font-black text-white">{t('Connected Links', 'Tautan Terhubung')}</h3>

                  <div className="space-y-2">
                    {displayLinks.map((link, idx) => (
                      <button
                        key={`${link.url}-${idx}`}
                        type="button"
                        data-sfx="regular"
                        onClick={() => {
                          if (isExternalHttpUrl(link.url) && !isTrustedInternalUrl(link.url)) {
                            setPendingExternalUrl(link.url);
                          } else {
                            copyText(link.url, link.title);
                          }
                        }}
                        className="kuro-press w-full p-2.5 rounded-xl bg-[#070c18] hover:bg-[#0e1629] border border-[#18233a] hover:border-[#38bdf8]/40 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer group"
                      >
                        <div className="flex items-center gap-3 min-w-0 flex-1">
                          <div className="w-9 h-9 rounded-xl bg-[#10192e] border border-[#1f2e4d] flex items-center justify-center shrink-0">
                            <SocialLinkLogo title={link.title} url={link.url} />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="text-xs font-bold text-white truncate group-hover:text-[#38bdf8] transition-colors">
                              {link.title}
                            </div>
                            <div className="text-[11px] text-[#38bdf8]/90 truncate">
                              {link.url.replace(/^https?:\/\//, '')}
                            </div>
                          </div>
                        </div>

                        <ExternalLink
                          className="w-3.5 h-3.5 text-slate-500 group-hover:text-[#38bdf8] shrink-0"
                          strokeWidth={2.2}
                        />
                      </button>
                    ))}
                  </div>
                </section>

                {/* 3. Info Selengkapnya Section */}
                <section className="rounded-2xl bg-[#0b1120] border border-[#19243b] p-4 space-y-2.5">
                  <h3 className="text-sm font-black text-white">{t('More Info', 'Info Selengkapnya')}</h3>

                  <div className="space-y-1.5 text-xs">
                    <button
                      type="button"
                      data-sfx="confirm"
                      onClick={() =>
                        copyText(`https://kurotube.app/${cleanHandle}`, t('Channel URL', 'URL Kanal'))
                      }
                      className="w-full flex items-center justify-between gap-3 py-1 text-left hover:text-[#38bdf8] transition-colors cursor-pointer group"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <Globe className="w-4 h-4 text-slate-400 group-hover:text-[#38bdf8] shrink-0" strokeWidth={2.1} />
                        <span className="text-[#38bdf8] font-medium truncate">
                          kurotube.app/{cleanHandle}
                        </span>
                      </div>
                      <Copy className="w-3.5 h-3.5 text-slate-500 group-hover:text-white shrink-0" strokeWidth={2.1} />
                    </button>

                    <div className="flex items-center gap-3 py-1 text-slate-200">
                      <MapPin className="w-4 h-4 text-slate-400 shrink-0" strokeWidth={2.1} />
                      <span>Indonesia</span>
                    </div>

                    <div className="flex items-center gap-3 py-1 text-slate-200">
                      <Calendar className="w-4 h-4 text-slate-400 shrink-0" strokeWidth={2.1} />
                      <span>{t('Joined on Oct 14, 2025', 'Bergabung pada 14 Okt 2025')}</span>
                    </div>

                    <div className="flex items-center gap-3 py-1 text-slate-200">
                      <TrendingUp className="w-4 h-4 text-slate-400 shrink-0" strokeWidth={2.1} />
                      <span className="tabular-nums">
                        {tf("views", "{formattedViews} x ditonton", { formattedViews })}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 pt-1 text-slate-200">
                      <Users className="w-4 h-4 text-slate-400 shrink-0" strokeWidth={2.1} />
                      <span className="tabular-nums">
                        {tf("followers", "{formattedSubs} pengikut", { formattedSubs })}
                      </span>
                    </div>
                  </div>
                </section>
              </div>
            </AnimatedModalDialog>
            <ExternalLinkModal
              url={pendingExternalUrl}
              onClose={() => setPendingExternalUrl(null)}
            />
          </AnimatedBackdrop>
        )}
      </AnimatePresence>
    );

    return typeof document !== 'undefined' ? createPortal(modalContent, document.body) : null;
  }
);
