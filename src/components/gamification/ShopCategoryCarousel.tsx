import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronRight,
  Frame,
  MessageSquareText,
} from 'lucide-react';
import { Language, ShopCategory, ShopItemDoc } from '../../types';
import { useAppReducedMotion } from '../../config/transitions';
import {
  SHOP_CAROUSEL_INTERVAL_MS,
  SHOP_CAROUSEL_SLIDES,
  SHOP_CAROUSEL_SLOT_SLIDE_INDEX,
  ShopCarouselSlideDef,
  getNextLeftwardTrackSlot,
  getLocalizedShopCarouselSlide,
  getSlideIndexFromTrackSlot,
  getTrackSlotFromSlideIndex,
} from '../../services/shopCarouselConfig';
import {
  getAvatarFrameVisual,
  getConsumableVisual,
  getDanmakuVisualStyle,
  getProfileThemeVisual,
  getStickerPackVisual,
} from '../../services/shopCosmeticStyles';
import { getMascotCostumeDef } from '../mascot/costumeCatalog';
import { MascotCostumeFaceLayer } from '../mascot/MascotCostumeFaceLayer';
import { MascotCostumeItemLayer } from '../mascot/MascotCostumeItemLayer';
import { ConsumableTierEmblem, FramedAvatarRing } from './CosmeticVisualPrimitives';
import { DanmakuArtworkSvg } from './DanmakuArtworkSvg';
import { ThemeSceneSvg } from './ThemeSceneSvg';
import { StickerPackTrioSvg } from './StickerPackArt';
import { getLocaleCatalogs, normalizeLanguage, tx } from '../../i18n';

export {
  SHOP_CAROUSEL_INTERVAL_MS,
  SHOP_CAROUSEL_SLIDES,
  SHOP_CAROUSEL_SLOT_SLIDE_INDEX,
  getNextLeftwardTrackSlot,
  getSlideIndexFromTrackSlot,
  getTrackSlotFromSlideIndex,
};
export type { ShopCarouselSlideDef };

const clampCarouselText = (text: string, maxLen: number): string =>
  text.length > maxLen ? `${text.slice(0, maxLen - 1)}…` : text;

const SLIDE_BG_MAP: Record<ShopCategory, string> = {
  mascot_outfit: '#081830',
  sticker_pack: '#1c0d24',
  consumable: '#071b2a',
  danmaku_style: '#130d2a',
  profile_theme: '#071d1b',
  avatar_frame: '#1d1408',
};

interface ShopCategoryCarouselProps {
  language: Language;
  activeCategory: 'all' | ShopCategory;
  shopItems: ShopItemDoc[];
  ownedIds?: Set<string>;
  creatorAvatarUrl?: string;
  onSelectCategory: (cat: ShopCategory) => void;
}

const SlideVisualArtwork: React.FC<{
  slide: ShopCarouselSlideDef;
  creatorAvatarUrl?: string;
  language: Language;
}> = React.memo(({ slide, creatorAvatarUrl, language }) => {
  switch (slide.category) {
    case 'mascot_outfit': {
      const costume = getMascotCostumeDef('sailor_cap');
      return (
        <div className="w-[72px] h-[72px] rounded-2xl bg-[#050b16] border border-[#1e4e6e] flex items-center justify-center shrink-0 relative">
          <div className="relative w-[58px] h-[58px] flex items-center justify-center">
            <img
              src="./KuroCon_clean.png"
              alt={tx(language, 'Kuro Costume', 'Kostum Kuro')}
              width={52}
              height={52}
              loading="eager"
              decoding="sync"
              className="w-[52px] h-[52px] object-contain block"
            />
            {costume && (
              <svg
                viewBox="-6.25 -6.25 112.5 112.5"
                width="58"
                height="58"
                overflow="hidden"
                className="absolute inset-0 w-[58px] h-[58px] pointer-events-none block"
                aria-hidden="true"
              >
                <MascotCostumeFaceLayer face={costume.face} palette={costume.palette} isBlinking={false} />
                <MascotCostumeItemLayer costume={costume} />
              </svg>
            )}
          </div>
        </div>
      );
    }
    case 'sticker_pack': {
      const packStyle = getStickerPackVisual('pack_kuro_party');
      const cats = getLocaleCatalogs(normalizeLanguage(language));
      const tagLabel = cats.stickerEditions?.trio?.editionWords?.[0] || 'CHIBI';
      return (
        <div className="w-[72px] h-[72px] rounded-2xl bg-[#0d0818] border border-[#5e2950] flex flex-col items-center justify-center gap-0.5 shrink-0 p-1">
          <StickerPackTrioSvg
            universeSlug={packStyle.universeSlug}
            editionIndex={2}
            frameShape="scallop"
            accentColor="#f472b6"
            secondaryColor="#fde047"
            width={64}
            height={42}
          />
          <span className="px-2 py-0.5 rounded-full bg-[#1f0e2c] border border-[#6e305f] text-[8px] font-black text-pink-200 tracking-wide">
            {tagLabel}
          </span>
        </div>
      );
    }
    case 'consumable': {
      const shieldVisual = getConsumableVisual('item_streak_freeze');
      const cats = getLocaleCatalogs(normalizeLanguage(language));
      const tagLabel = cats.shopCarousel?.consumable?.badge || 'UTILITY';
      return (
        <div className="w-[72px] h-[72px] rounded-2xl bg-[#071a26] border border-[#19536e] flex flex-col items-center justify-center gap-0.5 shrink-0 p-1">
          <ConsumableTierEmblem itemVisual={shieldVisual} compact />
          <span className="px-2 py-0.5 rounded-full bg-[#062230] border border-[#1a5f7a] text-[8px] font-black text-cyan-200 tracking-wide">
            {tagLabel}
          </span>
        </div>
      );
    }
    case 'danmaku_style': {
      const danmuPreset = getDanmakuVisualStyle('hologram_surge') || getDanmakuVisualStyle('neon_glow')!;
      const cats = getLocaleCatalogs(normalizeLanguage(language));
      const sampleWord = cats.danmuFamilies?.starburst?.phrase || 'SUGOI!!';
      return (
        <div className="w-[72px] h-[72px] rounded-2xl bg-[#0a081d] border border-[#442a73] relative flex flex-col items-center justify-center gap-1.5 px-1.5 shrink-0">
          <DanmakuArtworkSvg preset={danmuPreset} clipRx={28} />
          <span
            className="relative w-full text-center py-0.5 px-1 rounded-full border border-[#6d45b0] text-[8.5px] font-black text-purple-100 truncate"
            style={{ backgroundColor: 'rgba(10, 8, 29, 0.88)' }}
          >
            {sampleWord}
          </span>
          <span
            className="relative w-full text-center py-0.5 px-1 rounded-md border border-[#1f5d7a] text-[8px] font-bold text-cyan-200 inline-flex items-center justify-center gap-1"
            style={{ backgroundColor: 'rgba(6, 18, 34, 0.88)' }}
          >
            <MessageSquareText overflow="hidden" className="w-2.5 h-2.5 shrink-0" />
            <span>60FPS</span>
          </span>
        </div>
      );
    }
    case 'profile_theme': {
      const themeSample = getProfileThemeVisual('theme_polar_aurora');
      return (
        <div className="w-[72px] h-[72px] rounded-2xl bg-[#06181a] border border-[#165947] relative flex flex-col justify-end p-1 shrink-0">
          <ThemeSceneSvg themeVisual={themeSample} clipRx={24} />
          <div
            className="relative flex items-center justify-between gap-1 px-1.5 py-0.5 rounded-lg border border-[#1a6e59]"
            style={{ backgroundColor: 'rgba(5, 14, 20, 0.85)' }}
          >
            <span className="text-[7px] font-black text-emerald-200 uppercase tracking-wider">{tx(language, 'THEME', 'TEMA')}</span>
            <div className="flex items-center gap-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            </div>
          </div>
        </div>
      );
    }
    case 'avatar_frame': {
      const frameVisual = getAvatarFrameVisual('frame_cyber_gold');
      return (
        <div className="w-[72px] h-[72px] rounded-2xl bg-[#161006] border border-[#6b4d16] flex items-center justify-center shrink-0">
          <FramedAvatarRing
            frameStyle={frameVisual}
            avatarUrl={creatorAvatarUrl || './thumbnails/avatar_crest.jpg'}
            alt={tx(language, 'Frame', 'Bingkai')}
            sizePx={58}
            ringThicknessPx={2.5}
          />
        </div>
      );
    }
  }
});
SlideVisualArtwork.displayName = 'SlideVisualArtwork';

export const ShopCategoryCarousel: React.FC<ShopCategoryCarouselProps> = React.memo(({
  language,
  activeCategory,
  shopItems,
  ownedIds,
  creatorAvatarUrl,
  onSelectCategory,
}) => {
  const totalSlides = SHOP_CAROUSEL_SLIDES.length;

  const reducedMotion = useAppReducedMotion();
  const [trackSlot, setTrackSlot] = useState<number>(0);
  const [slideTick, setSlideTick] = useState<number>(0);
  const [isTouching, setIsTouching] = useState<boolean>(false);
  const [isInViewport, setIsInViewport] = useState<boolean>(true);
  const [isDocVisible, setIsDocVisible] = useState<boolean>(
    typeof document === 'undefined' ? true : document.visibilityState !== 'hidden'
  );
  const sectionRef = useRef<HTMLElement | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  const { countsByCategory, ownedByCategory } = useMemo(() => {
    const counts: Record<ShopCategory, number> = {
      mascot_outfit: 0,
      sticker_pack: 0,
      consumable: 0,
      danmaku_style: 0,
      profile_theme: 0,
      avatar_frame: 0,
    };
    const owned: Record<ShopCategory, number> = {
      mascot_outfit: 0,
      sticker_pack: 0,
      consumable: 0,
      danmaku_style: 0,
      profile_theme: 0,
      avatar_frame: 0,
    };
    for (const item of shopItems) {
      if (item.enabled && counts[item.category] !== undefined) {
        counts[item.category] += 1;
        if (ownedIds?.has(item.id)) {
          owned[item.category] += 1;
        }
      }
    }
    return { countsByCategory: counts, ownedByCategory: owned };
  }, [shopItems, ownedIds]);

  useEffect(() => {
    if (activeCategory !== 'all') {
      const idx = SHOP_CAROUSEL_SLIDES.findIndex((s) => s.category === activeCategory);
      if (idx >= 0) {
        setTrackSlot(getTrackSlotFromSlideIndex(idx));
        setSlideTick((t) => t + 1);
      }
    }
  }, [activeCategory]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsInViewport(entry.isIntersecting);
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const handleVisibility = () => {
      setIsDocVisible(document.visibilityState !== 'hidden');
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  const activeSlideIndex = getSlideIndexFromTrackSlot(trackSlot);
  const activeSlide = SHOP_CAROUSEL_SLIDES[activeSlideIndex] ?? SHOP_CAROUSEL_SLIDES[0];

  useEffect(() => {
    if (isTouching || !isInViewport || !isDocVisible) return;
    const timer = window.setInterval(() => {
      setTrackSlot((prev) => getNextLeftwardTrackSlot(prev));
      setSlideTick((t) => t + 1);
    }, SHOP_CAROUSEL_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isTouching, isInViewport, isDocVisible, slideTick]);

  const handleStepSlide = (delta: number) => {
    const nextSlide = (activeSlideIndex + delta + totalSlides) % totalSlides;
    setTrackSlot(getTrackSlotFromSlideIndex(nextSlide));
    setSlideTick((t) => t + 1);
  };

  const handleSelectDot = (targetSlideIdx: number) => {
    setTrackSlot(getTrackSlotFromSlideIndex(targetSlideIdx));
    setSlideTick((t) => t + 1);
  };

  const itemCount = countsByCategory[activeSlide.category] ?? 0;
  const ownedCount = ownedByCategory[activeSlide.category] ?? 0;
  const isSelectedFilter = activeCategory === activeSlide.category;
  const locActiveSlide = getLocalizedShopCarouselSlide(activeSlide, language);
  const slideTitle = locActiveSlide.title;
  const slideSubtitle = locActiveSlide.subtitle;
  const slideBgHex = SLIDE_BG_MAP[activeSlide.category] || '#081122';

  return (
    <section
      ref={sectionRef}
      data-testid="shop_category_carousel"
      aria-label={tx(language, "Kuro Shop Category Carousel", "Karusel Kategori Toko Kuro")}
      className="rounded-2xl bg-[#0a1222] border border-[#24395c] p-3 flex flex-col gap-2.5"
    >
      {/* Top Spotlight Label */}
      <div className="flex items-center gap-2 min-w-0 px-0.5">
        <span
          className="w-2 h-2 rounded-full shrink-0"
          style={{ backgroundColor: activeSlide.accentHex }}
        />
        <span className="text-[10px] font-black uppercase tracking-wider text-slate-300 truncate">
          {tx(language, "Category Spotlight", "Sorotan Kategori")}
        </span>
      </div>

      {/* Interactive Spotlight Card (WebView-safe static block flow without popLayout clipping) */}
      <div className="rounded-xl w-full min-h-[112px]">
        <button
          key={`${activeSlide.category}_${slideTick}`}
          type="button"
          data-sfx="regular"
          onTouchStart={(e) => {
            setIsTouching(true);
            touchStartXRef.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            setIsTouching(false);
            const startX = touchStartXRef.current;
            touchStartXRef.current = null;
            if (startX === null) return;
            const endX = e.changedTouches[0]?.clientX ?? startX;
            const dx = endX - startX;
            if (Math.abs(dx) >= 36) {
              handleStepSlide(dx < 0 ? 1 : -1);
            }
          }}
          onTouchCancel={() => {
            setIsTouching(false);
            touchStartXRef.current = null;
          }}
          onClick={() => {
            onSelectCategory(activeSlide.category);
          }}
          data-testid={`shop_carousel_slide_${activeSlide.category}_${trackSlot % totalSlides}`}
          style={{
            backgroundColor: slideBgHex,
            borderColor: isSelectedFilter ? activeSlide.accentHex : activeSlide.borderHex,
          }}
          className={`w-full min-h-[112px] text-left rounded-xl border p-3 flex items-center gap-3 cursor-pointer ${
            reducedMotion ? '' : 'animate-kuro-carousel-slide-left'
          }`}
        >
          <div className="w-[72px] h-[72px] shrink-0">
            <SlideVisualArtwork
              key={activeSlide.category}
              slide={activeSlide}
              creatorAvatarUrl={creatorAvatarUrl}
              language={language}
            />
          </div>

          <div className="flex-1 min-w-0 flex flex-col justify-between gap-1.5">
            <div className="flex items-center justify-between gap-1.5 min-w-0">
              <div className="flex items-center gap-1.5 min-w-0">
                <span
                  className="px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider bg-[#050a14] border shrink-0 inline-flex items-center gap-1"
                  style={{ color: activeSlide.accentHex, borderColor: activeSlide.borderHex }}
                >
                  {activeSlide.category === 'avatar_frame' && <Frame overflow="hidden" className="w-2.5 h-2.5 shrink-0" />}
                  <span>{locActiveSlide.badge}</span>
                </span>
                <span className="text-[10px] font-bold text-slate-300 tabular-nums shrink-0">
                  {itemCount} {tx(language, "Items", "Item")}
                </span>
              </div>
              {ownedCount > 0 && (
                <span className="text-[9.5px] font-black text-emerald-300 bg-[#071c15] border border-[#155e43] px-1.5 py-0.5 rounded-md tabular-nums shrink-0">
                  {ownedCount}/{itemCount}
                </span>
              )}
            </div>

            <div className="flex items-center justify-between gap-2 min-w-0">
              <h2 className="text-sm font-black text-white truncate min-w-0 leading-tight">
                {clampCarouselText(slideTitle, 32)}
              </h2>
              <span
                className="text-[10px] font-black shrink-0 inline-flex items-center gap-0.5"
                style={{ color: activeSlide.accentHex }}
              >
                <span>{isSelectedFilter ? (tx(language, "Active", "Aktif")) : (tx(language, "Open", "Buka"))}</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </div>

            <p className="text-[11px] text-slate-300 leading-snug line-clamp-2 min-h-[30px]">
              {clampCarouselText(slideSubtitle, 96)}
            </p>
          </div>
        </button>
      </div>

      {/* Centered Compact Interactive Category Indicator Dots */}
      <div className="flex items-center justify-center pt-0.5">
        <div
          className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-[#060c18] border border-[#1a2942]"
          role="tablist"
          aria-label={tx(language, "Category Spotlight", "Sorotan Kategori")}
        >
          {SHOP_CAROUSEL_SLIDES.map((slide, idx) => {
            const active = idx === activeSlideIndex;
            const slideMeta = getLocalizedShopCarouselSlide(slide, language);
            return (
              <button
                key={slide.category}
                type="button"
                role="tab"
                data-sfx="regular"
                aria-selected={active}
                aria-label={slideMeta.title}
                data-testid={`shop_carousel_dot_${slide.category}`}
                onClick={() => handleSelectDot(idx)}
                className="min-h-[20px] px-0.5 flex items-center justify-center cursor-pointer"
              >
                <span
                  style={{ backgroundColor: active ? slide.accentHex : '#475569' }}
                  className={`h-1.5 rounded-full transition-[width,background-color] duration-200 ${active ? 'w-4' : 'w-1.5'}`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
});
ShopCategoryCarousel.displayName = 'ShopCategoryCarousel';
