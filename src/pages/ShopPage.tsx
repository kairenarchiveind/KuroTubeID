import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowUpDown,
  Check,
  ChevronLeft,
  ChevronRight,
  Eye,
  MessageSquare,
  Search,
  Send,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  X,
  Zap,
} from 'lucide-react';
import { authService } from '../services';
import {
  emitGamificationUpdated,
  equipCosmeticItem,
  purchaseShopItem,
  useConsumableItem,
} from '../services/gamificationService';
import { getShopItemVisual } from '../services/gamificationVisuals';
import {
  getAvatarFrameVisual,
  getConsumableVisual,
  getDanmakuVisualStyle,
  getProfileThemeVisual,
  getStickerPackVisual,
} from '../services/shopCosmeticStyles';
import { diversifyShopItems } from '../services/shopOrdering';
import { safeMediaUrl, useMediaUrl } from '../hooks/useMediaUrl';
import { soundManager } from '../services/soundManager';
import { useAppStore } from '../store/useAppStore';
import { useGamificationStore } from '../store/useGamificationStore';
import { useToastStore } from '../store/useToastStore';
import { BadgeRarity, MascotExpression, ShopCategory, ShopItemDoc } from '../types';
import { RARITY_STYLE_MAP, getBadgeRarityLabel } from '../components/gamification/BadgeIcon';
import { ShopItemArtwork } from '../components/gamification/ShopItemArtwork';
import {
  ConsumableTierEmblem,
  DanmakuTreatmentCapsule,
  FramedAvatarRing,
  ThemeBiomeBackdrop,
} from '../components/gamification/CosmeticVisualPrimitives';
import { DanmakuArtworkSvg } from '../components/gamification/DanmakuArtworkSvg';
import { SingleStickerSvg } from '../components/gamification/StickerPackArt';
import { ShopCategoryCarousel } from '../components/gamification/ShopCategoryCarousel';
import { TakoMascot } from '../components/mascot/TakoMascot';
import { getMascotCostumeDef } from '../components/mascot/costumeCatalog';
import { getLocalizedShopItemMeta } from '../services/gamificationCatalog';
import { getShopItemCaption } from '../services/gamificationVisuals';
import { enSeed, getLocaleCatalogs, getLocaleUi, normalizeLanguage, tx, txf } from '../i18n';

type ShopSortMode = 'featured' | 'price_asc' | 'price_desc' | 'rarity';
type DanmuSpeedMode = 'slow' | 'normal' | 'turbo';
type FrameBackdropTone = 'void' | 'ocean' | 'sakura';

interface FlyingDanmuShot {
  id: number;
  text: string;
  lane: number;
  durationSec: number;
}

const SHOP_CATEGORIES: { id: 'all' | ShopCategory; labelId: string; labelEn: string }[] = [
  { id: 'all', labelId: 'Semua', labelEn: enSeed.ui.shopPage.categories.all },
  { id: 'mascot_outfit', labelId: 'Kostum Kuro', labelEn: enSeed.ui.shopPage.categories.mascot_outfit },
  { id: 'avatar_frame', labelId: 'Bingkai', labelEn: enSeed.ui.shopPage.categories.avatar_frame },
  { id: 'profile_theme', labelId: 'Tema', labelEn: enSeed.ui.shopPage.categories.profile_theme },
  { id: 'danmaku_style', labelId: 'Danmaku', labelEn: enSeed.ui.shopPage.categories.danmaku_style },
  { id: 'sticker_pack', labelId: 'Stiker', labelEn: enSeed.ui.shopPage.categories.sticker_pack },
  { id: 'consumable', labelId: 'Item Utilitas', labelEn: enSeed.ui.shopPage.categories.consumable },
];

const SORT_OPTIONS: { id: ShopSortMode; labelId: string; labelEn: string }[] = [
  { id: 'featured', labelId: 'Rekomendasi', labelEn: enSeed.ui.shopPage.sortOptions.featured },
  { id: 'price_asc', labelId: 'Termurah', labelEn: enSeed.ui.shopPage.sortOptions.price_asc },
  { id: 'price_desc', labelId: 'Termahal', labelEn: enSeed.ui.shopPage.sortOptions.price_desc },
  { id: 'rarity', labelId: 'Langka+', labelEn: enSeed.ui.shopPage.sortOptions.rarity },
];

const RARITY_RANK: Record<BadgeRarity, number> = {
  limited: 5,
  legendary: 4,
  epic: 3,
  rare: 2,
  common: 1,
};

type ShopMascotPreviewMode = 'costume' | MascotExpression;

const MASCOT_EXPRESSIONS: {
  id: ShopMascotPreviewMode;
  labelId: string;
  labelEn: string;
  activeClass: string;
}[] = [
  { id: 'happy', labelId: 'Senang', labelEn: enSeed.ui.shopPage.mascotExpressions.happy, activeClass: 'bg-[#2596be] border-[#38bdf8] text-[#040812]' },
  { id: 'excited', labelId: 'Antusias', labelEn: enSeed.ui.shopPage.mascotExpressions.excited, activeClass: 'bg-[#facc15] border-[#fde047] text-[#140e02]' },
  { id: 'angry', labelId: 'Marah', labelEn: enSeed.ui.shopPage.mascotExpressions.angry, activeClass: 'bg-[#dc2626] border-[#f87171] text-white' },
  { id: 'sad', labelId: 'Sedih', labelEn: enSeed.ui.shopPage.mascotExpressions.sad, activeClass: 'bg-[#0284c7] border-[#38bdf8] text-white' },
  { id: 'love', labelId: 'Suka', labelEn: enSeed.ui.shopPage.mascotExpressions.love, activeClass: 'bg-[#db2777] border-[#f472b6] text-white' },
  { id: 'winking', labelId: 'Kedip', labelEn: enSeed.ui.shopPage.mascotExpressions.winking, activeClass: 'bg-[#0ea5e9] border-[#7dd3fc] text-[#040812]' },
  { id: 'surprised', labelId: 'Kaget', labelEn: enSeed.ui.shopPage.mascotExpressions.surprised, activeClass: 'bg-[#f59e0b] border-[#fbbf24] text-[#140e02]' },
  { id: 'scared', labelId: 'Takut', labelEn: enSeed.ui.shopPage.mascotExpressions.scared, activeClass: 'bg-[#4f46e5] border-[#818cf8] text-white' },
  { id: 'sleeping', labelId: 'Tidur', labelEn: enSeed.ui.shopPage.mascotExpressions.sleeping, activeClass: 'bg-[#64748b] border-[#94a3b8] text-white' },
  { id: 'thumbs-up', labelId: 'Mantap', labelEn: enSeed.ui.shopPage.mascotExpressions['thumbs-up'], activeClass: 'bg-[#10b981] border-[#34d399] text-[#04120c]' },
  { id: 'costume', labelId: 'Kostum', labelEn: enSeed.ui.shopPage.mascotExpressions.costume, activeClass: 'bg-[#7c3aed] border-[#a78bfa] text-white' },
];

const FRAME_BACKDROP_OPTIONS: { id: FrameBackdropTone; bgHex: string; labelId: string; labelEn: string }[] = [
  { id: 'void', bgHex: '#050a14', labelId: 'Gelap', labelEn: enSeed.ui.shopPage.frameBackdrops.void },
  { id: 'ocean', bgHex: '#071d32', labelId: 'Samudra', labelEn: enSeed.ui.shopPage.frameBackdrops.ocean },
  { id: 'sakura', bgHex: '#231026', labelId: 'Sakura', labelEn: enSeed.ui.shopPage.frameBackdrops.sakura },
];

const PAGE_BATCH_SIZE = 12;

const clampShopText = (text: string, maxLen: number): string =>
  text.length > maxLen ? `${text.slice(0, maxLen - 1)}…` : text;

export const ShopPage: React.FC = () => {
  const navigate = useNavigate();
  const language = useAppStore((s) => s.language);
  const addToast = useToastStore((s) => s.addToast);
  const shopUi = getLocaleUi(language).shopPage;
  const shopCatalogs = useMemo(() => getLocaleCatalogs(normalizeLanguage(language)), [language]);

  const {
    loading,
    profile,
    shopItems,
    inventory,
    refresh,
  } = useGamificationStore();

  const currentUser = authService.getCurrentUser();
  const resolvedCreatorAvatar = safeMediaUrl(
    useMediaUrl(currentUser?.avatarUrl),
    currentUser?.avatarUrl
  );

  const [categoryFilter, setCategoryFilter] = useState<'all' | ShopCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [ownedOnly, setOwnedOnly] = useState(false);
  const [sortMode, setSortMode] = useState<ShopSortMode>('featured');
  const [visibleCount, setVisibleCount] = useState(PAGE_BATCH_SIZE);
  const [busyId, setBusyId] = useState<string | null>(null);

  // Interactive Studio Inspector modal state
  const [previewItemId, setPreviewItemId] = useState<string | null>(null);
  const [inspectorExpression, setInspectorExpression] = useState<ShopMascotPreviewMode>('happy');
  const [frameBackdropTone, setFrameBackdropTone] = useState<FrameBackdropTone>('ocean');
  const [danmuSpeed, setDanmuSpeed] = useState<DanmuSpeedMode>('normal');
  const [selectedDanmuPhrase, setSelectedDanmuPhrase] = useState<string | null>(null);
  const [danmuShots, setDanmuShots] = useState<FlyingDanmuShot[]>([]);
  const [danmuShotCounter, setDanmuShotCounter] = useState<number>(1);
  const [activeStickerBurst, setActiveStickerBurst] = useState<number | null>(null);
  const [stickerTapCount, setStickerTapCount] = useState<number>(0);
  const categoryTabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    refresh();
  }, [refresh]);

  useEffect(() => {
    const activeTabEl = categoryTabRefs.current[categoryFilter];
    if (activeTabEl && typeof activeTabEl.scrollIntoView === 'function') {
      activeTabEl.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }, [categoryFilter]);

  useEffect(() => {
    if (!previewItemId || typeof window === 'undefined') return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        soundManager.playCancel();
        setPreviewItemId(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [previewItemId]);

  const inventoryMap = useMemo(() => {
    const map = new Map<string, number>();
    for (const inv of inventory) {
      map.set(inv.itemId, inv.quantity);
    }
    return map;
  }, [inventory]);

  const ownedIdSet = useMemo(() => {
    const set = new Set<string>();
    for (const [itemId, qty] of inventoryMap.entries()) {
      if (qty > 0) set.add(itemId);
    }
    if ((profile?.streakFreezeCount ?? 0) > 0) {
      set.add('item_streak_freeze');
    }
    return set;
  }, [inventoryMap, profile?.streakFreezeCount]);

  const categoryCounts = useMemo(() => {
    const counts: Record<'all' | ShopCategory, number> = {
      all: 0,
      mascot_outfit: 0,
      avatar_frame: 0,
      profile_theme: 0,
      danmaku_style: 0,
      sticker_pack: 0,
      consumable: 0,
    };
    const seen = new Set<string>();
    for (const item of shopItems) {
      if (!item || !item.id || seen.has(item.id) || !item.enabled) continue;
      seen.add(item.id);
      counts.all += 1;
      if (counts[item.category] !== undefined) {
        counts[item.category] += 1;
      }
    }
    return counts;
  }, [shopItems]);

  const isItemEquipped = useCallback(
    (itemId: string, category: ShopCategory): boolean => {
      if (!profile) return false;
      switch (category) {
        case 'avatar_frame':
          return profile.equippedFrameId === itemId;
        case 'profile_theme':
          return profile.equippedThemeId === itemId;
        case 'danmaku_style': {
          const clean = itemId.replace(/^danmu_/, '');
          return profile.equippedDanmakuStyleId === itemId || profile.equippedDanmakuStyleId === clean;
        }
        case 'mascot_outfit': {
          const clean = itemId.replace(/^outfit_/, '');
          return profile.equippedMascotOutfitId === itemId || profile.equippedMascotOutfitId === clean;
        }
        case 'sticker_pack':
          return (profile.equippedStickerPackIds || []).includes(itemId);
        default:
          return false;
      }
    },
    [profile]
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredItems = useMemo(() => {
    const seenIds = new Set<string>();
    const matched = shopItems.filter((item) => {
      if (!item || !item.id || seenIds.has(item.id)) return false;
      seenIds.add(item.id);
      if (!item.enabled) return false;
      if (categoryFilter !== 'all' && item.category !== categoryFilter) return false;

      if (ownedOnly) {
        const qty = inventoryMap.get(item.id) || 0;
        if (item.category === 'consumable') {
          const ownedCount =
            item.id === 'item_streak_freeze'
              ? Math.max(qty, profile?.streakFreezeCount ?? 0)
              : qty;
          if (ownedCount <= 0) return false;
        } else if (qty <= 0) {
          return false;
        }
      }

      if (normalizedQuery) {
        const costume = item.category === 'mascot_outfit' ? getMascotCostumeDef(item.id) : null;
        const haystack = `${item.name} ${item.nameId} ${item.description} ${item.descriptionId} ${costume?.themeGroup || ''}`.toLowerCase();
        if (!haystack.includes(normalizedQuery)) return false;
      }

      return true;
    });

    if (sortMode === 'price_asc') {
      return [...matched].sort((a, b) => a.priceCoins - b.priceCoins || a.id.localeCompare(b.id));
    }
    if (sortMode === 'price_desc') {
      return [...matched].sort((a, b) => b.priceCoins - a.priceCoins || a.id.localeCompare(b.id));
    }
    if (sortMode === 'rarity') {
      return [...matched].sort(
        (a, b) =>
          (RARITY_RANK[b.rarity] || 0) - (RARITY_RANK[a.rarity] || 0) ||
          b.priceCoins - a.priceCoins ||
          a.id.localeCompare(b.id)
      );
    }

    return diversifyShopItems(matched, categoryFilter);
  }, [shopItems, categoryFilter, ownedOnly, normalizedQuery, sortMode, inventoryMap, profile?.streakFreezeCount]);

  const displayedItems = useMemo(
    () => filteredItems.slice(0, visibleCount),
    [filteredItems, visibleCount]
  );
  const hasMoreItems = visibleCount < filteredItems.length;

  const freezeReserveCount = Math.max(
    inventoryMap.get('item_streak_freeze') || 0,
    profile?.streakFreezeCount ?? 0
  );
  const activeUtilityBoostsList = useMemo(() => {
    const boosts = profile?.activeUtilityBoosts || {};
    const now = Date.now();
    return Object.entries(boosts)
      .filter(([, b]) => b && Date.parse(b.expiresAt) > now)
      .map(([familySlug, b]) => ({ ...b, familySlug }));
  }, [profile?.activeUtilityBoosts]);

  const activePreviewItem: ShopItemDoc | undefined = previewItemId
    ? shopItems.find((it) => it.id === previewItemId)
    : undefined;

  const activePreviewIndex = useMemo(
    () => (activePreviewItem ? filteredItems.findIndex((it) => it.id === activePreviewItem.id) : -1),
    [activePreviewItem, filteredItems]
  );

  const resetInspectorToys = () => {
    setInspectorExpression('happy');
    setSelectedDanmuPhrase(null);
    setDanmuShots([]);
    setDanmuShotCounter(1);
    setActiveStickerBurst(null);
    setStickerTapCount(0);
  };

  const handleOpenPreview = (itemId: string) => {
    resetInspectorToys();
    setPreviewItemId(itemId);
  };

  const handleStepPreview = (delta: number) => {
    if (filteredItems.length === 0 || activePreviewIndex < 0) return;
    const nextIdx = (activePreviewIndex + delta + filteredItems.length) % filteredItems.length;
    const nextItem = filteredItems[nextIdx];
    if (nextItem) {
      resetInspectorToys();
      setPreviewItemId(nextItem.id);
    }
  };

  const handleSelectCategory = (nextCat: 'all' | ShopCategory) => {
    setCategoryFilter(nextCat);
    setVisibleCount(PAGE_BATCH_SIZE);
    setPreviewItemId(null);
    resetInspectorToys();
  };

  const handleFireDanmuShot = (defaultSample: string) => {
    const durationSec = danmuSpeed === 'turbo' ? 2.1 : danmuSpeed === 'slow' ? 4.6 : 3.2;
    const nextId = danmuShotCounter;
    const phrase = selectedDanmuPhrase || defaultSample || 'Sugoi! 60FPS';
    const lane = (nextId - 1) % 3;
    setDanmuShotCounter((c) => c + 1);
    setDanmuShots((prev) => [...prev.slice(-5), { id: nextId, text: phrase, lane, durationSec }]);
    if (typeof window !== 'undefined') {
      window.setTimeout(() => {
        setDanmuShots((prev) => prev.filter((s) => s.id !== nextId));
      }, Math.ceil(durationSec * 1000) + 250);
    }
  };

  const handleBuyItem = async (itemId: string) => {
    if (!currentUser) {
      soundManager.playNavigation();
      navigate('/login');
      return;
    }
    setBusyId(itemId);
    try {
      const res = await purchaseShopItem(itemId, { emitEvent: false });
      soundManager.playConfirm();
      emitGamificationUpdated({
        profile: res.profile,
        newlyUnlockedBadges: res.newlyUnlockedBadges,
        mascotEvents: res.mascotEvents,
      });
      addToast(
        txf(language, "purchasedWithVirtualCoins", "Berhasil membeli \"{name}\" dengan Koin Virtual!", { name: tx(language, res.item.name, res.item.nameId) }),
        'success'
      );
      handleOpenPreview(itemId);
    } catch (err: any) {
      addToast(err?.message || (tx(language, "Purchase failed", "Pembelian gagal")), 'error');
    } finally {
      setBusyId(null);
    }
  };

  const handleEquipItem = async (itemId: string | null, category: ShopCategory) => {
    if (!currentUser) {
      soundManager.playNavigation();
      navigate('/login');
      return;
    }
    setBusyId(itemId || `unequip_${category}`);
    try {
      await equipCosmeticItem(itemId, category);
      if (itemId) soundManager.playConfirm();
      else soundManager.playCancel();
      addToast(tx(language, "Equipped cosmetic updated!", "Perlengkapan profil diperbarui!"), 'success');
    } catch (err: any) {
      addToast(err?.message || (tx(language, "Failed to equip item", "Gagal memakai item")), 'error');
    } finally {
      setBusyId(null);
    }
  };

  const handleUseConsumable = async (itemId: string) => {
    if (!currentUser) {
      soundManager.playNavigation();
      navigate('/login');
      return;
    }
    setBusyId(itemId);
    try {
      const res = await useConsumableItem(itemId, { emitEvent: false });
      soundManager.playConfirm();
      emitGamificationUpdated({
        profile: res.profile,
        mascotEvents: res.mascotEvents,
      });
      const itemTitle = getLocalizedShopItemMeta(res.item, language).name;
      const bonusSuffix =
        res.bonusExp > 0
          ? ` (+${res.bonusExp} EXP)`
          : res.grantedFreeze
            ? tx(language, " (+1 Streak Shield)", " (+1 Pelindung Streak)")
            : '';
      addToast(
        txf(language, "activated", "\"{itemTitle}\" diaktifkan!{bonusSuffix}", { itemTitle, bonusSuffix }),
        'success'
      );
    } catch (err: any) {
      addToast(err?.message || (tx(language, "Failed to use item", "Gagal mengaktifkan item")), 'error');
    } finally {
      setBusyId(null);
    }
  };

  if (!currentUser && !loading) {
    return (
      <div className="min-h-[calc(100vh-5rem)] bg-[#00040C] text-slate-100 flex items-center justify-center p-4 font-['KuroFont']">
        <div className="max-w-md w-full rounded-2xl bg-[#0a1222] border border-[#1d2c46] p-6 text-center space-y-4">
          <div className="mx-auto w-fit">
            <TakoMascot expression="excited" outfitId="sailor_cap" useOutfitExpression={false} size={82} interactive={false} />
          </div>
          <h1 className="text-lg font-black text-white">
            {tx(language, "Kuro Shop", "Toko Kuro")}
          </h1>
          <p className="text-xs text-slate-300 leading-relaxed">
            {tx(language, "Sign in to preview and unlock Kuro outfits, avatar frames, profile themes, and utility items with Virtual Coins.", "Masuk untuk mencoba pratinjau kostum Kuro, bingkai avatar, tema profil, dan item utilitas dengan Koin Virtual.")}
          </p>
          <button
            type="button"
            data-sfx="navigation"
            onClick={() => navigate('/login')}
            data-testid="shop_signin_cta"
            className="w-full min-h-[44px] rounded-xl bg-[#38bdf8] hover:bg-[#7dd3fc] text-[#050811] text-xs font-black cursor-pointer"
          >
            {tx(language, "Sign In Now", "Masuk Sekarang")}
          </button>
        </div>
      </div>
    );
  }

  const previewVisual = activePreviewItem
    ? getShopItemVisual(activePreviewItem.id, activePreviewItem.category)
    : null;
  const isWideDanmakuMode = categoryFilter === 'danmaku_style';

  return (
    <div className="w-full min-w-0 bg-[#00040C] text-slate-100 font-['KuroFont'] pb-6">
      <div className="w-full min-w-0 max-w-3xl mx-auto px-3 sm:px-4 pt-3.5 flex flex-col gap-3.5 bg-[#00040C]">
        {/* Store Header Bar */}
        <header
          className="rounded-2xl bg-[#0a1222] border border-[#1d2c46] p-3.5 flex items-center justify-between gap-2.5"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[#11203a] border border-[#24395c] flex items-center justify-center shrink-0">
              <ShoppingBag className="w-4 h-4 text-pink-300" />
            </div>
            <h1 className="text-base font-black text-white leading-tight truncate" data-testid="toko_kuro_heading">
              {tx(language, "Kuro Shop", "Toko Kuro")}
            </h1>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <div className="px-3 py-1.5 rounded-xl bg-[#060b16] border border-[#855812] flex items-center gap-1.5 shrink-0">
              <img
                src="./KuroCoin.png"
                alt={tx(language, 'Virtual Coins', 'Koin Virtual')}
                width={16}
                height={16}
                loading="eager"
                decoding="sync"
                className="w-4 h-4 object-contain"
              />
              <span className="text-xs font-black text-amber-300 tabular-nums" data-testid="shop_coin_balance">
                {profile?.virtualCoins ?? 0}
              </span>
            </div>
          </div>
        </header>

        {/* Interactive 6-Category Showcase Spotlight */}
        <ShopCategoryCarousel
          language={language}
          activeCategory={categoryFilter}
          shopItems={shopItems}
          ownedIds={ownedIdSet}
          creatorAvatarUrl={resolvedCreatorAvatar}
          onSelectCategory={handleSelectCategory}
        />

        {/* Search Input + Owned Filter */}
        <div className="flex items-center gap-2 w-full min-w-0 bg-[#00040C]">
          <div className="relative flex-1 min-w-0">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setVisibleCount(PAGE_BATCH_SIZE);
              }}
              placeholder={tx(language, "Search outfits, frames, danmaku, stickers...", "Cari kostum, bingkai, danmaku, stiker...")}
              className="w-full min-h-[40px] pl-8 pr-8 rounded-xl bg-[#0a1222] border border-[#1d2c46] focus:border-[#38bdf8] text-xs text-white placeholder:text-slate-500 outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                data-sfx="cancel"
                onClick={() => {
                  setSearchQuery('');
                  setVisibleCount(PAGE_BATCH_SIZE);
                }}
                aria-label={tx(language, "Clear search", "Hapus pencarian")}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
          <button
            type="button"
            data-sfx={ownedOnly ? 'toggleOff' : 'toggleOn'}
            onClick={() => {
              setOwnedOnly((v) => !v);
              setVisibleCount(PAGE_BATCH_SIZE);
            }}
            className={`min-h-[40px] px-3.5 rounded-xl border text-xs font-black whitespace-nowrap cursor-pointer shrink-0 ${
              ownedOnly
                ? 'bg-emerald-500 border-[#34d399] text-[#040812]'
                : 'bg-[#0a1222] border-[#1d2c46] text-slate-300 hover:text-white'
            }`}
          >
            {tx(language, "Owned", "Dimiliki")}
          </button>
        </div>

        {/* Horizontal Swipeable Category Filter Slider with Counts */}
        <div
          className="flex items-center gap-1.5 flex-nowrap overflow-x-auto no-scrollbar bg-[#00040C] py-0.5"
          role="tablist"
          aria-label={tx(language, "Kuro Shop Categories", "Kategori Toko Kuro")}
        >
          {SHOP_CATEGORIES.map((cat) => {
            const count = categoryCounts[cat.id] ?? 0;
            const active = categoryFilter === cat.id;
            return (
              <button
                key={cat.id}
                ref={(el) => {
                  categoryTabRefs.current[cat.id] = el;
                }}
                type="button"
                role="tab"
                data-sfx="regular"
                aria-selected={active}
                onClick={() => handleSelectCategory(cat.id)}
                data-testid={`shop_filter_${cat.id}`}
                className={`min-h-[36px] px-3 rounded-xl border text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center gap-1.5 ${
                  active
                    ? 'bg-[#2596be] border-[#38bdf8] text-[#040812]'
                    : 'bg-[#0a1222] border-[#1d2c46] text-slate-300 hover:text-white'
                }`}
              >
                <span>{shopUi.categories[cat.id] || cat.labelEn}</span>
                <span
                  className={`text-[10px] font-black tabular-nums ${
                    active ? 'text-[#082032]' : 'text-slate-500'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Sort Chips & Result Count */}
        <div className="flex flex-wrap items-center justify-between gap-2 bg-[#00040C]">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-slate-400 mr-0.5">
              <ArrowUpDown className="w-3 h-3" />
              <span>{tx(language, "Sort:", "Urut:")}</span>
            </span>
            {SORT_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                data-sfx="regular"
                onClick={() => {
                  setSortMode(opt.id);
                  setVisibleCount(PAGE_BATCH_SIZE);
                }}
                className={`min-h-[28px] px-2.5 rounded-lg border text-[10px] font-bold cursor-pointer ${
                  sortMode === opt.id
                    ? 'bg-[#172b4d] text-[#38bdf8] border-[#1e5c82]'
                    : 'bg-[#0a1222] text-slate-400 border-[#1d2c46] hover:text-slate-200'
                }`}
              >
                {shopUi.sortOptions[opt.id] || opt.labelEn}
              </button>
            ))}
          </div>

          {(searchQuery || ownedOnly || sortMode !== 'featured') && (
            <button
              type="button"
              data-sfx="cancel"
              onClick={() => {
                setSearchQuery('');
                setOwnedOnly(false);
                setSortMode('featured');
                setVisibleCount(PAGE_BATCH_SIZE);
              }}
              className="text-[11px] text-[#38bdf8] font-bold hover:underline cursor-pointer shrink-0"
            >
              {tx(language, "Reset", "Reset")}
            </button>
          )}
        </div>

        {/* Active Utility Status Bar (shown on Utility Items tab) */}
        {categoryFilter === 'consumable' && (
          <div
            data-testid="shop_utility_status_bar"
            className="rounded-2xl bg-[#0a1222] border border-[#1d2c46] px-3 py-2.5 flex flex-wrap items-center justify-between gap-2 text-[10px]"
          >
            <div className="inline-flex items-center gap-1.5 font-bold text-cyan-200">
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-300 shrink-0" />
              <span>
                {txf(language, "streakShieldXArmed", "Pelindung Streak: {freezeReserveCount}x Siaga", { freezeReserveCount })}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              {activeUtilityBoostsList.length === 0 ? (
                <span className="text-slate-400 font-semibold">
                  {tx(language, "Active boosts: None", "Boost aktif: Belum ada")}
                </span>
              ) : (
                activeUtilityBoostsList.slice(0, 3).map((boost) => (
                  <span
                    key={boost.itemId}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#0b231b] border border-[#166549] text-emerald-300 font-black"
                  >
                    <Zap className="w-2.5 h-2.5 shrink-0" />
                    <span>{boost.badgeTag}</span>
                  </span>
                ))
              )}
            </div>
          </div>
        )}

        {/* Responsive Item Catalog Grid (Full-width Danmaku Stage cards in Danmaku tab, adaptive 1/2/3 col elsewhere) */}
        {displayedItems.length === 0 ? (
          <div className="rounded-2xl bg-[#0a1222] border border-[#1d2c46] p-6 text-center space-y-3">
            <p className="text-xs font-bold text-slate-300">
              {tx(language, "No matching outfits or items found.", "Tidak ada kostum atau item yang cocok.")}
            </p>
            <button
              type="button"
              data-sfx="cancel"
              onClick={() => {
                setCategoryFilter('all');
                setSearchQuery('');
                setOwnedOnly(false);
                setSortMode('featured');
                setVisibleCount(PAGE_BATCH_SIZE);
                setPreviewItemId(null);
              }}
              className="min-h-[40px] px-4 py-2 rounded-xl bg-[#2596be] text-[#040812] text-xs font-black cursor-pointer"
            >
              {tx(language, "Show All", "Tampilkan Semua")}
            </button>
          </div>
        ) : (
          <>
            <div
              className={
                isWideDanmakuMode
                  ? 'grid grid-cols-1 sm:grid-cols-2 gap-3 items-stretch'
                  : 'grid grid-cols-1 min-[340px]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)] gap-2.5 items-stretch'
              }
            >
              {displayedItems.map((item) => {
                const qty = inventoryMap.get(item.id) || 0;
                const consumableQty =
                  item.category === 'consumable'
                    ? item.id === 'item_streak_freeze'
                      ? Math.max(qty, profile?.streakFreezeCount ?? 0)
                      : qty
                    : qty;
                const owned = item.category !== 'consumable' && qty > 0;
                const equipped = isItemEquipped(item.id, item.category);
                const levelLocked = (profile?.level ?? 0) < item.minLevel;
                const cannotAfford = (profile?.virtualCoins ?? 0) < item.priceCoins;
                const style = RARITY_STYLE_MAP[item.rarity] || RARITY_STYLE_MAP.common;
                const isInspected = activePreviewItem?.id === item.id;
                const consumableVisual =
                  item.category === 'consumable'
                    ? getConsumableVisual(item.id, item.previewToken)
                    : null;
                const activeConsumableBoost = consumableVisual
                  ? profile?.activeUtilityBoosts?.[consumableVisual.familySlug]
                  : undefined;
                const isThisBoostActive = Boolean(
                  activeConsumableBoost &&
                    activeConsumableBoost.itemId === item.id &&
                    Date.parse(activeConsumableBoost.expiresAt) > Date.now()
                );

                const localizedMeta = getLocalizedShopItemMeta(item, language);
                const titleText = clampShopText(localizedMeta.name, isWideDanmakuMode ? 60 : 52);
                const descText = clampShopText(localizedMeta.description, isWideDanmakuMode ? 96 : 68);
                const isPassiveFreeze = item.id === 'item_streak_freeze';

                return (
                  <article
                    key={item.id}
                    data-testid={`shop_item_${item.id}`}
                    className={`min-w-0 rounded-2xl border flex flex-col justify-between ${
                      equipped
                        ? 'bg-[#10253f] border-[#38bdf8]'
                        : isInspected
                          ? 'bg-[#0e1a2e] border-[#7dd3fc]'
                          : 'bg-[#0a1222] border-[#1d2c46]'
                    }`}
                  >
                    {/* Card Top Meta Strip + Interactive Artwork Trigger */}
                    <div
                      role="button"
                      tabIndex={0}
                      data-sfx="regular"
                      onClick={() => handleOpenPreview(item.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleOpenPreview(item.id);
                        }
                      }}
                      className="w-full min-w-0 text-left cursor-pointer flex flex-col shrink-0 rounded-t-2xl"
                    >
                      <div className="w-full min-h-[30px] py-1 px-2.5 bg-[#070e1c] rounded-t-2xl border-b border-[#16233b] flex items-center justify-between gap-1.5 text-[9px] font-black uppercase min-w-0">
                        <span className={`${style.text} truncate min-w-0`}>
                          {getBadgeRarityLabel(item.rarity, language)}
                        </span>
                        <span
                          className={`shrink-0 whitespace-nowrap ${
                            equipped
                              ? 'text-[#38bdf8]'
                              : owned
                                ? 'text-emerald-300'
                                : levelLocked
                                  ? 'text-amber-300'
                                  : 'text-slate-400'
                          }`}
                        >
                          {equipped
                            ? tx(language, "On", "Aktif")
                            : owned
                              ? tx(language, "Owned", "Dimiliki")
                              : item.minLevel > 0
                                ? `Lv.${item.minLevel}+`
                                : tx(language, "All", "Semua")}
                        </span>
                      </div>

                      <div className="w-full min-h-[112px] shrink-0 bg-[#061022]">
                        <ShopItemArtwork
                          itemId={item.id}
                          category={item.category}
                          previewToken={item.previewToken}
                          creatorAvatarUrl={resolvedCreatorAvatar}
                          language={language}
                        />
                      </div>
                    </div>

                    {/* Title, Description, Price & Action Dock */}
                    <div className="p-2.5 flex flex-col gap-2 flex-1 min-w-0 justify-between rounded-b-2xl bg-[#0a1222]">
                      <div className="min-w-0">
                        <h3 className="text-xs font-black text-white leading-tight line-clamp-2 min-h-[2rem]">
                          {titleText}
                        </h3>
                        <p className="text-[10.5px] text-slate-300 mt-1 leading-snug line-clamp-2 min-h-[28px]">
                          {descText}
                        </p>
                      </div>

                      <div className="flex flex-col gap-2 pt-2 border-t border-[#182338] min-w-0">
                        <div className="flex items-center justify-between gap-1.5 text-xs font-black text-amber-300 min-w-0">
                          <div className="inline-flex items-center gap-1 shrink-0">
                            <img
                              src="./KuroCoin.png"
                              alt=""
                              width={15}
                              height={15}
                              loading="eager"
                              decoding="sync"
                              className="w-[15px] h-[15px] object-contain"
                            />
                            <span className="tabular-nums">{item.priceCoins}</span>
                          </div>

                          <div className="inline-flex items-center gap-1.5 min-w-0">
                            {item.category === 'consumable' && (
                              <span
                                className={`text-[10px] font-bold tabular-nums truncate ${
                                  isThisBoostActive
                                    ? 'text-emerald-300'
                                    : consumableQty > 0
                                      ? 'text-cyan-300'
                                      : 'text-slate-400'
                                }`}
                              >
                                {isThisBoostActive
                                  ? txf(language, "activeX", "Aktif x{consumableQty}", { consumableQty })
                                  : isPassiveFreeze && consumableQty > 0
                                    ? txf(language, "armedX", "Siaga x{consumableQty}", { consumableQty })
                                    : `x${consumableQty}`}
                              </span>
                            )}
                            <button
                              type="button"
                              data-sfx="regular"
                              onClick={() => handleOpenPreview(item.id)}
                              className="min-h-[28px] px-2 rounded-lg bg-[#0d192d] border border-[#24395c] hover:border-[#38bdf8] text-[10px] font-bold text-[#38bdf8] inline-flex items-center gap-1 cursor-pointer shrink-0"
                            >
                              <Eye className="w-3 h-3 shrink-0" />
                              <span>
                                {item.category === 'consumable'
                                  ? tx(language, "Detail", "Detail")
                                  : tx(language, "Try", "Coba")}
                              </span>
                            </button>
                          </div>
                        </div>

                        {item.category === 'consumable' && consumableQty > 0 && !isPassiveFreeze ? (
                          <div className="flex items-center gap-1.5 min-w-0">
                            <button
                              type="button"
                              data-sfx="none"
                              disabled={busyId === item.id}
                              onClick={() => handleUseConsumable(item.id)}
                              data-testid={`use_shop_item_${item.id}`}
                              className="flex-1 min-w-0 min-h-[40px] px-2 rounded-xl bg-[#2596be] text-[#040812] text-[11px] font-black inline-flex items-center justify-center gap-1 cursor-pointer"
                            >
                              <Sparkles className="w-3 h-3 shrink-0" />
                              <span className="truncate">{tx(language, "Use", "Pakai")}</span>
                            </button>
                            <button
                              type="button"
                              data-sfx="none"
                              disabled={levelLocked || cannotAfford || busyId === item.id}
                              onClick={() => handleBuyItem(item.id)}
                              data-testid={`buy_shop_item_${item.id}`}
                              className={`min-h-[40px] px-2.5 rounded-xl text-[11px] font-black shrink-0 whitespace-nowrap ${
                                levelLocked || cannotAfford
                                  ? 'bg-[#121a2d] text-slate-400 cursor-not-allowed'
                                  : 'bg-amber-400 hover:bg-amber-300 text-slate-950 cursor-pointer'
                              }`}
                            >
                              {levelLocked ? `Lv.${item.minLevel}+` : tx(language, "+ Buy", "+ Beli")}
                            </button>
                          </div>
                        ) : owned ? (
                          <button
                            type="button"
                            data-sfx="none"
                            disabled={busyId === item.id}
                            onClick={() => handleEquipItem(equipped ? null : item.id, item.category)}
                            data-testid={`equip_shop_item_${item.id}`}
                            className={`w-full min-h-[40px] px-3 rounded-xl text-[11px] font-black inline-flex items-center justify-center gap-1 cursor-pointer ${
                              equipped
                                ? 'bg-[#0b231b] text-emerald-300 border border-[#166549]'
                                : 'bg-[#2596be] text-[#040812]'
                            }`}
                          >
                            {equipped && <Check className="w-3.5 h-3.5 shrink-0" />}
                            <span>
                              {equipped
                                ? tx(language, "Equipped", "Terpasang")
                                : tx(language, "Equip", "Pasang")}
                            </span>
                          </button>
                        ) : (
                          <button
                            type="button"
                            data-sfx="none"
                            disabled={levelLocked || cannotAfford || busyId === item.id}
                            onClick={() => handleBuyItem(item.id)}
                            data-testid={`buy_shop_item_${item.id}`}
                            className={`w-full min-h-[40px] px-3 rounded-xl text-[11px] font-black ${
                              levelLocked || cannotAfford
                                ? 'bg-[#121a2d] text-slate-400 cursor-not-allowed'
                                : 'bg-amber-400 hover:bg-amber-300 text-slate-950 cursor-pointer'
                            }`}
                          >
                            {levelLocked
                              ? `Lv.${item.minLevel}+`
                              : cannotAfford
                                ? tx(language, "Need Coins", "Koin Kurang")
                                : item.category === 'consumable' && consumableQty > 0
                                  ? txf(language, "buyMoreX", "Beli Lagi ({consumableQty}x)", { consumableQty })
                                  : tx(language, "Buy", "Beli")}
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {hasMoreItems && (
              <div className="pt-2 flex justify-center">
                <button
                  type="button"
                  data-sfx="regular"
                  onClick={() => setVisibleCount((prev) => Math.min(filteredItems.length, prev + PAGE_BATCH_SIZE))}
                  className="min-h-[42px] px-5 py-2 rounded-xl bg-[#0a1222] border border-[#1d2c46] hover:border-[#38bdf8] text-xs font-bold text-[#38bdf8] cursor-pointer"
                >
                  {txf(language, "loadMoreRemaining_2", "Muat Lebih Banyak ({displayedItemsCount} tersisa)", { displayedItemsCount: filteredItems.length - displayedItems.length })}
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Interactive Studio Inspector Bottom Sheet / Modal (Zero Page Layout Shift & Rich Category Toys) */}
      {activePreviewItem && previewVisual && (
        <div
          data-sfx="cancel"
          className="fixed inset-0 z-[90] bg-black/75 flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setPreviewItemId(null)}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-label={getLocalizedShopItemMeta(activePreviewItem, language).name}
            data-testid="toko_kuro_inline_preview"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg max-h-[88dvh] overflow-y-auto rounded-t-3xl sm:rounded-2xl bg-[#0a1222] border border-[#2d4872] p-4 space-y-3.5"
          >
            {/* Inspector Header with Prev/Next Stepping & Close */}
            <div className="flex items-start justify-between gap-2 min-w-0">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span
                    className={`text-[10px] font-black uppercase ${
                      (RARITY_STYLE_MAP[activePreviewItem.rarity] || RARITY_STYLE_MAP.common).text
                    }`}
                  >
                    {getBadgeRarityLabel(activePreviewItem.rarity, language)}
                  </span>
                  <span className="text-[10px] text-slate-500">•</span>
                  <span className="text-[10px] font-bold text-slate-300">
                    {activePreviewItem.minLevel > 0 ? `Lv.${activePreviewItem.minLevel}+` : tx(language, "All Levels", "Semua Level")}
                  </span>
                </div>
                <h2 className="text-sm font-black text-white mt-0.5 truncate">
                  {getLocalizedShopItemMeta(activePreviewItem, language).name}
                </h2>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                {filteredItems.length > 1 && activePreviewIndex >= 0 && (
                  <>
                    <button
                      type="button"
                      data-sfx="regular"
                      onClick={() => handleStepPreview(-1)}
                      aria-label={tx(language, "Previous item", "Item sebelumnya")}
                      className="min-w-[34px] min-h-[34px] rounded-xl bg-[#060c18] border border-[#1d2c46] text-slate-300 hover:text-white inline-flex items-center justify-center cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      data-sfx="regular"
                      onClick={() => handleStepPreview(1)}
                      aria-label={tx(language, "Next item", "Item berikutnya")}
                      className="min-w-[34px] min-h-[34px] rounded-xl bg-[#060c18] border border-[#1d2c46] text-slate-300 hover:text-white inline-flex items-center justify-center cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </>
                )}
                <button
                  type="button"
                  data-sfx="cancel"
                  onClick={() => setPreviewItemId(null)}
                  aria-label={tx(language, "Close preview", "Tutup pratinjau")}
                  className="min-w-[34px] min-h-[34px] rounded-xl bg-[#060c18] border border-[#1d2c46] text-slate-300 hover:text-white inline-flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Category-Specific Interactive Studio Stage */}
            <div className="rounded-2xl bg-[#050a14] border border-[#182640] p-3.5 space-y-3">
              {activePreviewItem.category === 'mascot_outfit' && (
                <div className="space-y-3">
                  <div className="flex flex-col items-center justify-center gap-2 py-1">
                    <TakoMascot
                      expression={inspectorExpression === 'costume' ? 'happy' : inspectorExpression}
                      outfitId={activePreviewItem.previewToken}
                      useOutfitExpression={inspectorExpression === 'costume'}
                      animated
                      size={92}
                      interactive
                      showBubbleOnTap
                    />
                    <span className="text-[11px] font-bold text-[#38bdf8]">
                      {tx(language, "Tap Tako or pick an expression below!", "Ketuk Tako atau pilih ekspresi di bawah!")}
                    </span>
                  </div>

                  <div className="flex items-center justify-center gap-1.5 flex-wrap">
                    {MASCOT_EXPRESSIONS.map((exp) => {
                      const active = inspectorExpression === exp.id;
                      return (
                        <button
                          key={exp.id}
                          type="button"
                          data-sfx="regular"
                          data-testid={`shop_expr_${exp.id}`}
                          onClick={() => setInspectorExpression(exp.id)}
                          className={`min-h-[30px] px-2.5 rounded-lg border text-[10px] font-bold cursor-pointer ${
                            active
                              ? exp.activeClass
                              : 'bg-[#0a1222] border-[#1d2c46] text-slate-300 hover:text-white'
                          }`}
                        >
                          {(shopUi.mascotExpressions as Record<string, string>)[exp.id] || exp.labelEn}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {activePreviewItem.category === 'avatar_frame' && (() => {
                const fStyle = getAvatarFrameVisual(activePreviewItem.id, activePreviewItem.previewToken);
                const backdrop =
                  FRAME_BACKDROP_OPTIONS.find((b) => b.id === frameBackdropTone) || FRAME_BACKDROP_OPTIONS[1];
                return (
                  <div className="space-y-3">
                    <div
                      className="rounded-xl p-4 border border-[#1d2c46] flex items-center gap-3.5 justify-center"
                      style={{ backgroundColor: backdrop.bgHex }}
                    >
                      <FramedAvatarRing
                        frameStyle={fStyle}
                        avatarUrl={resolvedCreatorAvatar || './thumbnails/avatar_crest.jpg'}
                        alt="Avatar Preview"
                        sizePx={80}
                        ringThicknessPx={3.5}
                      />
                      <div className="min-w-0 max-w-[220px]">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-xs font-black text-white truncate">
                            {clampShopText(currentUser?.displayName || tx(language, 'KuroTube Creator', 'Kreator KuroTube'), 24)}
                          </span>
                          <span
                            className="px-1.5 py-0.5 rounded text-[8.5px] font-black uppercase shrink-0 bg-[#050a14] border"
                            style={{ color: fStyle.accentHex, borderColor: `${fStyle.accentHex}55` }}
                          >
                            {(shopCatalogs.frameCrafts as Record<string, { name?: string }>)?.[fStyle.craftSlug]?.name || fStyle.craftSlug.replace('_', ' ')}
                          </span>
                        </div>
                        <p className="text-[10px] text-slate-300 mt-1">
                          {tx(language, "Preview on profile card backdrop", "Pratinjau pada latar kartu profil")}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-center gap-1.5 flex-wrap">
                      {FRAME_BACKDROP_OPTIONS.map((tone) => (
                        <button
                          key={tone.id}
                          type="button"
                          data-sfx="regular"
                          onClick={() => setFrameBackdropTone(tone.id)}
                          className={`min-h-[30px] px-2.5 rounded-lg text-[10px] font-bold inline-flex items-center gap-1.5 cursor-pointer ${
                            frameBackdropTone === tone.id
                              ? 'bg-[#2596be] text-[#040812]'
                              : 'bg-[#0a1222] border border-[#1d2c46] text-slate-300'
                          }`}
                        >
                          <span
                            className="w-2.5 h-2.5 rounded-full border border-[#475569]"
                            style={{ backgroundColor: tone.bgHex }}
                          />
                          <span>{shopUi.frameBackdrops[tone.id] || tone.labelEn}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })()}

              {activePreviewItem.category === 'profile_theme' && (() => {
                const tStyle = getProfileThemeVisual(activePreviewItem.id, activePreviewItem.previewToken);
                return (
                  <div className="w-full rounded-xl border" style={{ borderColor: `${tStyle.accentHex}66` }}>
                    <ThemeBiomeBackdrop themeVisual={tStyle} roundedClass="rounded-t-xl" heightClass="min-h-[156px]" />
                    <div className="px-3.5 py-2.5 rounded-b-xl bg-[#070f1e] flex items-center justify-between gap-2 min-w-0">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <img
                          src={resolvedCreatorAvatar || './thumbnails/avatar_crest.jpg'}
                          alt="Creator"
                          width={32}
                          height={32}
                          loading="eager"
                          decoding="sync"
                          className="w-8 h-8 rounded-full object-cover border shrink-0"
                          style={{ borderColor: tStyle.accentHex }}
                        />
                        <div className="min-w-0">
                          <div className="text-xs font-black text-white truncate">
                            {clampShopText(currentUser?.displayName || tx(language, 'KuroTube Creator', 'Kreator KuroTube'), 22)}
                          </div>
                          <div className="text-[10px] text-slate-300 truncate">
                            {getShopItemCaption(activePreviewItem.id, activePreviewItem.category, language)}
                          </div>
                        </div>
                      </div>
                      <span
                        className="px-2 py-0.5 rounded-md text-[9px] font-black uppercase bg-[#050a14] border shrink-0"
                        style={{ color: tStyle.accentHex, borderColor: `${tStyle.accentHex}55` }}
                      >
                        Lv.{profile?.level ?? 0}
                      </span>
                    </div>
                  </div>
                );
              })()}

              {activePreviewItem.category === 'danmaku_style' && (() => {
                const dStyle =
                  getDanmakuVisualStyle(activePreviewItem.previewToken) ||
                  getDanmakuVisualStyle(activePreviewItem.id) ||
                  getDanmakuVisualStyle('neon_glow')!;
                const samplePhrases = Array.from(
                  new Set([
                    dStyle.sample || 'Sugoi! 60FPS',
                    'KuroGG!!',
                    'Mantap 60FPS!',
                    'Takoyaki OP!',
                  ])
                );
                const activePhrase = selectedDanmuPhrase || samplePhrases[0];

                return (
                  <div className="space-y-2.5">
                    <div className="rounded-xl border border-[#1d2c46]">
                      <DanmakuTreatmentCapsule preset={dStyle} roundedClass="rounded-xl" />
                    </div>

                    {/* Interactive Mini-Player Flying Danmaku Stage */}
                    <div
                      className="relative h-24 w-full rounded-xl bg-[#030710] border flex items-center justify-center"
                      style={{
                        borderColor: `${dStyle.borderColor}`,
                        clipPath: 'inset(0 round 0.75rem)',
                      }}
                    >
                      <DanmakuArtworkSvg preset={dStyle} opacity={0.55} />
                      {danmuShots.length === 0 ? (
                        <span
                          className="relative text-[10px] font-bold text-slate-200 px-3 py-1 rounded-full text-center"
                          style={{ backgroundColor: 'rgba(5, 10, 20, 0.72)' }}
                        >
                          {tx(language, "Press \"Fire Shot\" to preview live flying danmaku", "Tekan \"Luncurkan\" untuk melihat teks melayang")}
                        </span>
                      ) : (
                        danmuShots.map((shot) => (
                          <div
                            key={shot.id}
                            onAnimationEnd={() =>
                              setDanmuShots((prev) => prev.filter((s) => s.id !== shot.id))
                            }
                            style={{
                              top: `${10 + shot.lane * 28}px`,
                              animationDuration: `${shot.durationSec}s`,
                            }}
                            className="animate-kuro-danmu absolute left-0 w-full pointer-events-none"
                          >
                            <span
                              className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#050a14] border text-[11px] font-black whitespace-nowrap ${
                                dStyle.isMono ? 'font-mono' : ''
                              }`}
                              style={{
                                color: dStyle.textColor,
                                borderColor: dStyle.borderColor,
                              }}
                            >
                              {shot.text}
                            </span>
                          </div>
                        ))
                      )}
                    </div>

                    {/* Phrase & Speed Selectors + Launch Button */}
                    <div className="flex items-center justify-center gap-1.5 flex-wrap">
                      {samplePhrases.map((phrase) => (
                        <button
                          key={phrase}
                          type="button"
                          data-sfx="regular"
                          onClick={() => setSelectedDanmuPhrase(phrase)}
                          className={`min-h-[28px] px-2 rounded-lg text-[10px] font-bold cursor-pointer ${
                            activePhrase === phrase
                              ? 'bg-[#172b4d] text-[#38bdf8] border border-[#227ba6]'
                              : 'bg-[#0a1222] border border-[#1d2c46] text-slate-300'
                          }`}
                        >
                          {clampShopText(phrase, 16)}
                        </button>
                      ))}
                    </div>

                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <div className="flex items-center gap-1">
                        {(['slow', 'normal', 'turbo'] as DanmuSpeedMode[]).map((spd) => (
                          <button
                            key={spd}
                            type="button"
                            data-sfx="regular"
                            onClick={() => setDanmuSpeed(spd)}
                            className={`min-h-[30px] px-2 rounded-lg text-[10px] font-bold uppercase cursor-pointer ${
                              danmuSpeed === spd
                                ? 'bg-[#2596be] text-[#040812]'
                                : 'bg-[#0a1222] border border-[#1d2c46] text-slate-400'
                            }`}
                          >
                            {spd === 'slow'
                              ? tx(language, 'Slow', 'Lambat')
                              : spd === 'normal'
                                ? tx(language, 'Normal', 'Normal')
                                : tx(language, 'Fast', 'Cepat')}
                          </button>
                        ))}
                      </div>

                      <button
                        type="button"
                        data-sfx="regular"
                        onClick={() => handleFireDanmuShot(dStyle.sample)}
                        className="min-h-[34px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-[#040812] text-[11px] font-black cursor-pointer"
                      >
                        <Send className="w-3 h-3" />
                        <span>{tx(language, "Fire Shot", "Luncurkan")}</span>
                      </button>
                    </div>
                  </div>
                );
              })()}

              {activePreviewItem.category === 'sticker_pack' && (() => {
                const pStyle = getStickerPackVisual(activePreviewItem.id, activePreviewItem.previewToken);
                const selectedSlot = activeStickerBurst ?? 0;
                const selectedLabel = pStyle.badges[selectedSlot] || pStyle.badges[0] || 'Kuro';

                return (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 flex-wrap justify-center">
                      {pStyle.badges.map((badgeLabel, idx) => {
                        const active = selectedSlot === idx;
                        return (
                          <button
                            key={`${activePreviewItem.id}_${idx}`}
                            type="button"
                            data-sfx="regular"
                            onClick={() => {
                              setActiveStickerBurst(idx);
                              setStickerTapCount((c) => c + 1);
                            }}
                            style={{
                              borderColor: active ? pStyle.accentColor : `${pStyle.accentColor}44`,
                              backgroundColor: active ? '#132442' : '#0a1222',
                            }}
                            className="px-3 py-2 rounded-xl border flex flex-col items-center gap-1 cursor-pointer"
                          >
                            <SingleStickerSvg
                              universeSlug={pStyle.universeSlug}
                              slot={(idx % 3) as 0 | 1 | 2}
                              editionIndex={pStyle.editionIndex}
                              frameShape={pStyle.frameShape}
                              accentColor={pStyle.accentColor}
                              secondaryColor={pStyle.secondaryColor}
                              size={42}
                            />
                            <span className="text-[10px] font-black text-white">{badgeLabel}</span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Simulated Comment Bubble Preview */}
                    <div className="rounded-xl bg-[#091224] border border-[#1d2c46] p-2.5 flex items-center gap-2.5">
                      <MessageSquare className="w-4 h-4 text-[#38bdf8] shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="text-[10px] font-black text-white truncate">
                          {currentUser?.displayName || tx(language, 'KuroTube Creator', 'Kreator KuroTube')}
                        </div>
                        <div className="text-[10px] text-slate-300 truncate">
                          {txf(language, "sentStickerX", "Mengirim stiker \"{selectedLabel}\" ({value2}x)", { selectedLabel, value2: stickerTapCount + 1 })}
                        </div>
                      </div>
                      <SingleStickerSvg
                        universeSlug={pStyle.universeSlug}
                        slot={(selectedSlot % 3) as 0 | 1 | 2}
                        editionIndex={pStyle.editionIndex}
                        frameShape={pStyle.frameShape}
                        accentColor={pStyle.accentColor}
                        secondaryColor={pStyle.secondaryColor}
                        size={32}
                      />
                    </div>
                  </div>
                );
              })()}

              {activePreviewItem.category === 'consumable' && (() => {
                const cVisual = getConsumableVisual(activePreviewItem.id, activePreviewItem.previewToken);
                const rawQty = inventoryMap.get(activePreviewItem.id) || 0;
                const itemQty =
                  activePreviewItem.id === 'item_streak_freeze'
                    ? Math.max(rawQty, profile?.streakFreezeCount ?? 0)
                    : rawQty;
                const activeBoost = profile?.activeUtilityBoosts?.[cVisual.familySlug];
                const isBoostActive = Boolean(
                  activeBoost && Date.parse(activeBoost.expiresAt) > Date.now()
                );
                const isPassiveFreeze = activePreviewItem.id === 'item_streak_freeze';

                return (
                  <div
                    style={{
                      backgroundColor: '#071526',
                      borderColor: cVisual.borderColor,
                    }}
                    className="w-full px-3.5 py-3 rounded-xl border space-y-2.5 min-w-0"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <ConsumableTierEmblem itemVisual={cVisual} />
                      <div className="text-left min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2 min-w-0">
                          <span className="text-xs font-black text-white truncate min-w-0">
                            {getLocalizedShopItemMeta(activePreviewItem, language).name}
                          </span>
                          <span
                            className="text-[9px] font-black px-1.5 py-0.5 rounded bg-[#050b16] border shrink-0"
                            style={{ color: cVisual.accentColor, borderColor: `${cVisual.accentColor}55` }}
                          >
                            {cVisual.badgeTag}
                          </span>
                        </div>
                        <div className="flex items-center flex-wrap gap-1.5 mt-1.5 text-[10px] font-bold">
                          <span className={itemQty > 0 ? 'text-emerald-300' : 'text-slate-400'}>
                            {itemQty > 0
                              ? txf(language, "ownedX", "Dimiliki: {itemQty}x", { itemQty })
                              : tx(language, "Not owned (0x)", "Belum dimiliki (0x)")}
                          </span>
                          {isPassiveFreeze && itemQty > 0 && (
                            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#082f49] text-cyan-200 text-[9px] font-black">
                              <ShieldCheck className="w-2.5 h-2.5" />
                              <span>{tx(language, "Auto-Armed", "Otomatis Siaga")}</span>
                            </span>
                          )}
                          {isBoostActive && activeBoost && (
                            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#0b231b] text-emerald-300 text-[9px] font-black">
                              <Sparkles className="w-2.5 h-2.5" />
                              <span>
                                {txf(language, "active", "Aktif ({badgeTag})", { badgeTag: activeBoost.badgeTag })}
                              </span>
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })()}

              {/* Full Item Description */}
              <p className="text-[11px] text-slate-300 leading-relaxed">
                {getLocalizedShopItemMeta(activePreviewItem, language).description}
              </p>
            </div>

            {/* Modal Persistent Footer Action Bar */}
            {(() => {
              const qty = inventoryMap.get(activePreviewItem.id) || 0;
              const itemQty =
                activePreviewItem.category === 'consumable' && activePreviewItem.id === 'item_streak_freeze'
                  ? Math.max(qty, profile?.streakFreezeCount ?? 0)
                  : qty;
              const owned = activePreviewItem.category !== 'consumable' && qty > 0;
              const equipped = isItemEquipped(activePreviewItem.id, activePreviewItem.category);
              const levelLocked = (profile?.level ?? 0) < activePreviewItem.minLevel;
              const cannotAfford = (profile?.virtualCoins ?? 0) < activePreviewItem.priceCoins;
              const isPassiveFreeze = activePreviewItem.id === 'item_streak_freeze';

              return (
                <div className="flex items-center gap-2 pt-1">
                  <div className="px-3 py-2 rounded-xl bg-[#060c18] border border-[#855812] flex items-center gap-1.5 shrink-0">
                    <img
                      src="./KuroCoin.png"
                      alt=""
                      width={16}
                      height={16}
                      loading="eager"
                      decoding="sync"
                      className="w-4 h-4 object-contain"
                    />
                    <span className="text-xs font-black text-amber-300 tabular-nums">
                      {activePreviewItem.priceCoins}
                    </span>
                  </div>

                  {activePreviewItem.category === 'consumable' && !isPassiveFreeze && itemQty > 0 && (
                    <button
                      type="button"
                      data-sfx="none"
                      disabled={busyId === activePreviewItem.id}
                      onClick={() => handleUseConsumable(activePreviewItem.id)}
                      data-testid={`preview_use_shop_item_${activePreviewItem.id}`}
                      className="flex-1 min-h-[42px] px-3 rounded-xl bg-[#2596be] text-[#040812] text-xs font-black inline-flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{txf(language, "useX", "Gunakan ({itemQty}x)", { itemQty })}</span>
                    </button>
                  )}

                  {owned ? (
                    <button
                      type="button"
                      data-sfx="none"
                      disabled={busyId === activePreviewItem.id}
                      onClick={() =>
                        handleEquipItem(equipped ? null : activePreviewItem.id, activePreviewItem.category)
                      }
                      className={`flex-1 min-h-[42px] px-3 rounded-xl text-xs font-black inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                        equipped
                          ? 'bg-[#0b231b] text-emerald-300 border border-[#166549]'
                          : 'bg-[#2596be] text-[#040812]'
                      }`}
                    >
                      {equipped && <Check className="w-4 h-4" />}
                      <span>
                        {equipped
                          ? tx(language, "Equipped", "Terpasang")
                          : tx(language, "Equip Now", "Pasang Sekarang")}
                      </span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      data-sfx="none"
                      disabled={levelLocked || cannotAfford || busyId === activePreviewItem.id}
                      onClick={() => handleBuyItem(activePreviewItem.id)}
                      data-testid={`preview_buy_shop_item_${activePreviewItem.id}`}
                      className={`flex-1 min-h-[42px] px-3 rounded-xl text-xs font-black cursor-pointer ${
                        levelLocked || cannotAfford
                          ? 'bg-[#121a2d] text-slate-400 cursor-not-allowed'
                          : 'bg-amber-400 hover:bg-amber-300 text-slate-950'
                      }`}
                    >
                      {levelLocked
                        ? `Lv.${activePreviewItem.minLevel}+`
                        : cannotAfford
                          ? tx(language, "Need Coins", "Koin Kurang")
                          : itemQty > 0
                            ? tx(language, "+ Buy More", "+ Beli Lagi")
                            : tx(language, "Buy Now", "Beli Sekarang")}
                    </button>
                  )}
                </div>
              );
            })()}
          </section>
        </div>
      )}
    </div>
  );
};

export default ShopPage;
