import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence } from 'framer-motion';
import {
  Bell,
  BellOff,
  BellRing,
  Check,
  ChevronRight,
  FolderPlus,
  Globe,
  Lock,
  Plus,
  Search,
  UserMinus,
  X,
} from 'lucide-react';
import { ChannelDoc, Language } from '../../types';
import {
  saveSubscriptionCategory,
  setChannelCategoryMembership,
  SubscriptionCategory,
  SubscriptionNotificationLevel,
} from '../../services/subscriptionCategoryService';
import { safeMediaUrl, useMediaUrl } from '../../hooks/useMediaUrl';
import { soundManager } from '../../services/soundManager';
import {
  AnimatedBackdrop,
  AnimatedBottomSheet,
  AnimatedModalDialog,
} from '../common/MotionPrimitives';
import { tx } from '../../i18n';

const SmallChannelAvatar: React.FC<{ src?: string; title: string; className?: string }> = ({
  src,
  title,
  className = 'w-9 h-9 rounded-full object-cover',
}) => {
  const resolved = useMediaUrl(src);
  const safeSrc = safeMediaUrl(resolved, src);
  const initials = (title || 'KR')
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || '')
    .join('');

  if (!safeSrc) {
    return (
      <div
        className={`${className} bg-[#182238] border border-[#283654] flex items-center justify-center text-[11px] font-black text-[#38bdf8] shrink-0`}
      >
        {initials || 'KR'}
      </div>
    );
  }
  return <img src={safeSrc} alt={title} decoding="async" className={`${className} bg-slate-900 shrink-0`} />;
};

export const CategoryCollageThumb: React.FC<{
  category: SubscriptionCategory;
  channelMap: Map<string, ChannelDoc>;
  sizeClass?: string;
}> = ({ category, channelMap, sizeClass = 'w-28 aspect-video' }) => {
  const thumbs = useMemo(() => {
    return category.channelIds
      .slice(0, 4)
      .map((id) => channelMap.get(id))
      .filter((c): c is ChannelDoc => Boolean(c));
  }, [category.channelIds, channelMap]);

  if (thumbs.length === 0) {
    return (
      <div
        className={`${sizeClass} rounded-xl bg-gradient-to-br from-[#141e33] to-[#0b1120] border border-[#24324d] flex items-center justify-center shrink-0`}
      >
        <FolderPlus className="w-5 h-5 text-[#38bdf8]/70" />
      </div>
    );
  }

  return (
    <div
      className={`${sizeClass} rounded-xl overflow-hidden bg-[#0e1526] border border-[#24324d] grid grid-cols-2 grid-rows-2 gap-[1px] shrink-0 relative`}
    >
      {Array.from({ length: 4 }).map((_, idx) => {
        const ch = thumbs[idx];
        return ch ? (
          <div key={ch.id} className="w-full h-full bg-[#11192c] flex items-center justify-center overflow-hidden">
            <SmallChannelAvatar
              src={ch.avatarUrl}
              title={ch.title}
              className="w-full h-full object-cover rounded-none"
            />
          </div>
        ) : (
          <div key={`empty_${idx}`} className="w-full h-full bg-[#101829]" />
        );
      })}
      <div className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/80 text-[9px] font-bold text-white leading-none tabular-nums">
        {category.channelIds.length}
      </div>
    </div>
  );
};

interface FollowManagementSheetProps {
  isOpen: boolean;
  channel: ChannelDoc | null;
  notificationLevel: SubscriptionNotificationLevel;
  language: Language;
  onClose: () => void;
  onSelectNotificationLevel: (level: SubscriptionNotificationLevel) => void;
  onOpenSaveToCategory: () => void;
  onUnfollow: () => void;
}

export const FollowManagementSheet: React.FC<FollowManagementSheetProps> = ({
  isOpen,
  channel,
  notificationLevel,
  language,
  onClose,
  onSelectNotificationLevel,
  onOpenSaveToCategory,
  onUnfollow,
}) => {
  const isId = language === 'id';
  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && channel && (
        <AnimatedBackdrop
          key="follow_manage_backdrop"
          data-sfx="cancel"
          className="fixed inset-0 z-[105] bg-black/75 flex items-end sm:items-center justify-center p-0 sm:p-4 font-['KuroFont']"
          onClick={onClose}
        >
          <AnimatedBottomSheet
            ariaLabel={channel.title}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-t-3xl sm:rounded-3xl bg-[#111827] border-t sm:border border-[#24324d] p-4 pb-6 space-y-2 shadow-2xl"
          >
            <div className="w-10 h-1 bg-slate-700 rounded-full mx-auto mb-2 sm:hidden" />

            <div className="flex items-center gap-3 pb-2.5 border-b border-[#1d283f]">
              <SmallChannelAvatar src={channel.avatarUrl} title={channel.title} className="w-10 h-10 rounded-full object-cover" />
              <div className="min-w-0 flex-1">
                <div className="text-sm font-black text-white truncate">{channel.title}</div>
                <div className="text-[11px] text-slate-400 truncate">{channel.handle}</div>
              </div>
              <button
                type="button"
                data-sfx="cancel"
                onClick={onClose}
                aria-label={tx(language, "Close", "Tutup")}
                className="w-9 h-9 rounded-full bg-[#1a2438] text-slate-300 flex items-center justify-center cursor-pointer kuro-press"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Add to category row */}
            <button
              type="button"
              data-sfx="regular"
              data-testid="follow_sheet_add_to_category"
              onClick={onOpenSaveToCategory}
              className="kuro-press w-full min-h-[52px] px-3 py-2.5 rounded-2xl hover:bg-[#192338] flex items-center justify-between gap-3 text-left transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-[#1a253d] border border-[#2a3958] text-[#38bdf8] flex items-center justify-center shrink-0">
                  <FolderPlus className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs sm:text-sm font-bold text-white">
                    {tx(language, "Add to category", "Tambahkan ke kategori")}
                  </div>
                  <div className="text-[11px] text-slate-400 truncate">
                    {tx(language, "Categorize this channel for easier access", "Kategorikan kanal ini agar lebih mudah diakses")}
                  </div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
            </button>

            <div className="h-px bg-[#1d283f] my-1" />

            {/* Notifications Section */}
            <div className="px-1 pt-1">
              <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-2 pb-1.5">
                {tx(language, "Notifications", "Notifikasi")}
              </div>

              {(
                [
                  {
                    id: 'all',
                    label: tx(language, "All", "Semua"),
                    icon: BellRing,
                  },
                  {
                    id: 'personalized',
                    label: tx(language, "Personalized", "Dipersonalisasi"),
                    icon: Bell,
                  },
                  {
                    id: 'none',
                    label: tx(language, "None", "Tidak ada"),
                    icon: BellOff,
                  },
                ] as const
              ).map((opt) => {
                const Icon = opt.icon;
                const active = notificationLevel === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    data-sfx="regular"
                    data-testid={`follow_notif_${opt.id}`}
                    onClick={() => onSelectNotificationLevel(opt.id)}
                    className={`kuro-press w-full min-h-[48px] px-3 rounded-xl flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                      active ? 'bg-[#162742] text-white' : 'hover:bg-[#192338] text-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className={`w-4 h-4 ${active ? 'text-[#38bdf8]' : 'text-slate-300'}`} />
                      <span className="text-xs sm:text-sm font-semibold">{opt.label}</span>
                    </div>
                    {active && <Check className="w-4 h-4 text-[#38bdf8]" />}
                  </button>
                );
              })}
            </div>

            <div className="h-px bg-[#1d283f] my-1" />

            {/* Unfollow */}
            <button
              type="button"
              data-sfx="cancel"
              data-testid="follow_sheet_unfollow"
              onClick={onUnfollow}
              className="kuro-press w-full min-h-[48px] px-3 rounded-xl hover:bg-rose-500/10 text-rose-300 flex items-center gap-3 text-left transition-colors cursor-pointer"
            >
              <UserMinus className="w-4 h-4 shrink-0" />
              <span className="text-xs sm:text-sm font-bold">
                {tx(language, "Unfollow", "Berhenti mengikuti")}
              </span>
            </button>
          </AnimatedBottomSheet>
        </AnimatedBackdrop>
      )}
    </AnimatePresence>,
    document.body
  );
};

interface SaveChannelToCategoriesSheetProps {
  isOpen: boolean;
  channel: ChannelDoc | null;
  categories: SubscriptionCategory[];
  channelMap: Map<string, ChannelDoc>;
  language: Language;
  uid?: string;
  onClose: () => void;
  onRequestNewCategory: () => void;
  onSaved: (nextCategories: SubscriptionCategory[]) => void;
}

export const SaveChannelToCategoriesSheet: React.FC<SaveChannelToCategoriesSheetProps> = ({
  isOpen,
  channel,
  categories,
  channelMap,
  language,
  uid,
  onClose,
  onRequestNewCategory,
  onSaved,
}) => {
  const isId = language === 'id';
  const [search, setSearch] = useState('');
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (!isOpen || !channel) return;
    setSearch('');
    const initial = new Set(
      categories.filter((c) => c.channelIds.includes(channel.id)).map((c) => c.id)
    );
    setSelectedIds(initial);
  }, [isOpen, channel, categories]);

  const filteredCategories = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return categories;
    return categories.filter((c) => c.title.toLowerCase().includes(q));
  }, [categories, search]);

  if (typeof document === 'undefined') return null;

  const handleDone = () => {
    if (!channel) return;
    const next = setChannelCategoryMembership(channel.id, Array.from(selectedIds), uid);
    soundManager.playConfirm();
    onSaved(next);
    onClose();
  };

  return createPortal(
    <AnimatePresence>
      {isOpen && channel && (
        <AnimatedBackdrop
          key="save_to_category_backdrop"
          data-sfx="cancel"
          className="fixed inset-0 z-[110] bg-black/80 flex items-end sm:items-center justify-center p-0 sm:p-4 font-['KuroFont']"
          onClick={onClose}
        >
          <AnimatedBottomSheet
            ariaLabel={tx(language, "Save channel to category", "Simpan kanal ke kategori")}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-t-3xl sm:rounded-3xl bg-[#111827] border-t sm:border border-[#24324d] p-4 space-y-3 max-h-[82vh] flex flex-col shadow-2xl"
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-black text-white">
                {tx(language, "Save channel to...", "Simpan kanal ke...")}
              </h3>
              <button
                type="button"
                data-sfx="regular"
                data-testid="save_cat_new_button"
                onClick={onRequestNewCategory}
                className="min-h-[36px] px-2.5 rounded-xl text-xs font-bold text-[#38bdf8] hover:bg-[#1a253d] inline-flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>{tx(language, "New category", "Kategori baru")}</span>
              </button>
            </div>

            <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#0a101d] border border-[#22304b]">
              <Search className="w-4 h-4 text-slate-400 shrink-0" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={tx(language, "Search category", "Cari kategori")}
                className="flex-1 bg-transparent text-xs text-white placeholder:text-slate-500 outline-none"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  className="text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="flex-1 overflow-y-auto space-y-1 pr-0.5 min-h-[120px]">
              {filteredCategories.length === 0 ? (
                <div className="py-8 text-center text-xs text-slate-400 space-y-2">
                  <p>
                    {categories.length === 0
                      ? tx(language, "No categories yet. Tap \"+ New category\" to create one.", "Belum ada kategori. Ketuk \"+ Kategori baru\" untuk membuat.")
                      : tx(language, "No matching categories.", "Tidak ada kategori yang cocok.")}
                  </p>
                </div>
              ) : (
                filteredCategories.map((cat) => {
                  const checked = selectedIds.has(cat.id);
                  const firstCh = cat.channelIds
                    .map((cid) => channelMap.get(cid))
                    .find(Boolean);
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      data-sfx="regular"
                      onClick={() => {
                        setSelectedIds((prev) => {
                          const next = new Set(prev);
                          if (next.has(cat.id)) next.delete(cat.id);
                          else next.add(cat.id);
                          return next;
                        });
                      }}
                      className="w-full min-h-[48px] px-2 py-1.5 rounded-xl hover:bg-[#192338] flex items-center justify-between gap-3 text-left cursor-pointer transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                            checked
                              ? 'bg-[#38bdf8] border-[#38bdf8] text-[#050811]'
                              : 'border-slate-500 bg-transparent'
                          }`}
                        >
                          {checked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </span>
                        <SmallChannelAvatar
                          src={firstCh?.avatarUrl}
                          title={cat.title}
                          className="w-7 h-7 rounded-md object-cover"
                        />
                        <span className="text-xs sm:text-sm font-semibold text-white truncate">
                          {cat.title}
                        </span>
                      </div>
                      {cat.privacy === 'private' ? (
                        <Lock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      ) : (
                        <Globe className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      )}
                    </button>
                  );
                })
              )}
            </div>

            <div className="pt-2 border-t border-[#1d283f] flex items-center justify-end gap-2">
              <button
                type="button"
                data-sfx="cancel"
                onClick={onClose}
                className="min-h-[44px] px-4 rounded-xl text-xs font-bold text-slate-300 hover:bg-[#1a2438] cursor-pointer"
              >
                {tx(language, "Cancel", "Batal")}
              </button>
              <button
                type="button"
                data-sfx="confirm"
                data-testid="save_cat_done_button"
                onClick={handleDone}
                className="min-h-[44px] px-5 rounded-xl bg-[#2596be] hover:bg-[#38bdf8] text-[#050811] text-xs font-black inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Check className="w-4 h-4" />
                <span>{tx(language, "Done", "Selesai")}</span>
              </button>
            </div>
          </AnimatedBottomSheet>
        </AnimatedBackdrop>
      )}
    </AnimatePresence>,
    document.body
  );
};

interface CreateCategoryFlowModalProps {
  isOpen: boolean;
  channels: ChannelDoc[];
  preselectedChannelIds?: string[];
  editingCategory?: SubscriptionCategory | null;
  language: Language;
  uid?: string;
  onClose: () => void;
  onCreated: (cat: SubscriptionCategory) => void;
}

export const CreateCategoryFlowModal: React.FC<CreateCategoryFlowModalProps> = ({
  isOpen,
  channels,
  preselectedChannelIds = [],
  editingCategory,
  language,
  uid,
  onClose,
  onCreated,
}) => {
  const isId = language === 'id';
  const [step, setStep] = useState<'pick_channels' | 'name_dialog'>('pick_channels');
  const [selectedChannelIds, setSelectedChannelIds] = useState<Set<string>>(new Set());
  const [sortMode, setSortMode] = useState<'recent' | 'az'>('recent');
  const [title, setTitle] = useState('');
  const [privacy, setPrivacy] = useState<'public' | 'private'>('private');

  useEffect(() => {
    if (!isOpen) return;
    if (editingCategory) {
      setStep('pick_channels');
      setSelectedChannelIds(new Set(editingCategory.channelIds));
      setTitle(editingCategory.title);
      setPrivacy(editingCategory.privacy);
    } else {
      setStep('pick_channels');
      setSelectedChannelIds(new Set(preselectedChannelIds));
      setTitle('');
      setPrivacy('private');
    }
  }, [isOpen, editingCategory, preselectedChannelIds]);

  const sortedChannels = useMemo(() => {
    const copy = [...channels];
    if (sortMode === 'az') {
      copy.sort((a, b) => (a.title || '').localeCompare(b.title || ''));
    }
    return copy;
  }, [channels, sortMode]);

  if (typeof document === 'undefined') return null;

  const handleCreate = () => {
    const clean = title.trim();
    if (!clean) return;
    const saved = saveSubscriptionCategory(
      {
        id: editingCategory?.id,
        title: clean,
        privacy,
        channelIds: Array.from(selectedChannelIds),
      },
      uid
    );
    soundManager.playConfirm();
    onCreated(saved);
    onClose();
  };

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <AnimatedBackdrop
          key="create_cat_flow_backdrop"
          data-sfx="cancel"
          className="fixed inset-0 z-[115] bg-[#070b14]/95 flex flex-col font-['KuroFont']"
          onClick={onClose}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg mx-auto h-full flex flex-col bg-[#090e1a] relative"
          >
            {/* Step 1: Add Channels Header */}
            <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-[#1c263b]">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  data-sfx="cancel"
                  onClick={onClose}
                  aria-label={tx(language, "Close", "Tutup")}
                  className="w-10 h-10 rounded-full hover:bg-[#161f33] text-slate-200 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
                <h2 className="text-base font-black text-white">
                  {tx(language, "Add Channels", "Tambah Kanal")}
                </h2>
              </div>

              <button
                type="button"
                data-sfx="confirm"
                data-testid="add_channels_next_btn"
                onClick={() => setStep('name_dialog')}
                className="min-h-[40px] px-4 rounded-xl text-xs font-black text-[#38bdf8] hover:bg-[#142038] cursor-pointer"
              >
                {tx(language, "Next", "Berikutnya")}
              </button>
            </div>

            {/* Filter & selected count */}
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#141d30] text-xs">
              <button
                type="button"
                onClick={() => setSortMode((prev) => (prev === 'recent' ? 'az' : 'recent'))}
                className="px-3 py-1.5 rounded-full bg-[#141d31] border border-[#24324d] text-slate-200 font-bold cursor-pointer"
              >
                {sortMode === 'recent'
                  ? tx(language, "Recently subscribed", "Baru diikuti")
                  : 'A - Z'}
              </button>
              <span className="text-slate-400 font-semibold tabular-nums">
                {selectedChannelIds.size}{' '}
                {tx(language, "channels selected", "kanal dipilih")}
              </span>
            </div>

            {/* Channels Checklist */}
            <div className="flex-1 overflow-y-auto px-3 py-2 space-y-1">
              {sortedChannels.length === 0 ? (
                <div className="py-12 text-center text-xs text-slate-400">
                  {tx(language, "Follow creators first to add them to a category.", "Ikuti kreator terlebih dahulu untuk memasukkannya ke kategori.")}
                </div>
              ) : (
                sortedChannels.map((ch) => {
                  const checked = selectedChannelIds.has(ch.id);
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      data-sfx="regular"
                      onClick={() => {
                        setSelectedChannelIds((prev) => {
                          const next = new Set(prev);
                          if (next.has(ch.id)) next.delete(ch.id);
                          else next.add(ch.id);
                          return next;
                        });
                      }}
                      className="w-full min-h-[54px] px-2.5 py-2 rounded-xl hover:bg-[#131b2e] flex items-center justify-between gap-3 text-left cursor-pointer transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <SmallChannelAvatar
                          src={ch.avatarUrl}
                          title={ch.title}
                          className="w-9 h-9 rounded-full object-cover"
                        />
                        <div className="min-w-0">
                          <div className="text-xs sm:text-sm font-bold text-white truncate">
                            {ch.title}
                          </div>
                          <div className="text-[11px] text-slate-400 truncate">
                            {ch.handle}
                          </div>
                        </div>
                      </div>
                      <span
                        className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                          checked
                            ? 'bg-[#38bdf8] border-[#38bdf8] text-[#050811]'
                            : 'border-slate-500 bg-transparent'
                        }`}
                      >
                        {checked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            {/* Step 2 Dialog: New Category */}
            {step === 'name_dialog' && (
              <div
                onClick={() => setStep('pick_channels')}
                className="fixed inset-0 z-20 bg-black/70 flex items-center justify-center p-4"
              >
                <AnimatedModalDialog
                  ariaLabel={tx(language, "New Category", "Kategori Baru")}
                  onClick={(e) => e.stopPropagation()}
                  className="w-full max-w-sm rounded-2xl bg-[#141b2b] border border-[#283654] p-5 space-y-4 shadow-2xl"
                >
                  <h3 className="text-base font-black text-white">
                    {editingCategory
                      ? tx(language, "Edit Category", "Edit Kategori")
                      : tx(language, "New Category", "Kategori Baru")}
                  </h3>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-slate-400 block">
                      {tx(language, "Title", "Judul")}
                    </label>
                    <input
                      type="text"
                      autoFocus
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder={tx(language, "Category title...", "Nama kategori...")}
                      className="w-full px-3 py-2.5 rounded-xl bg-[#0a101d] border border-[#24324d] focus:border-[#38bdf8] text-xs sm:text-sm text-white outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-slate-400 block">
                      {tx(language, "Privacy", "Privasi")}
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {(
                        [
                          { id: 'public', label: tx(language, "Public", "Publik"), icon: Globe },
                          { id: 'private', label: tx(language, "Private", "Privat"), icon: Lock },
                        ] as const
                      ).map((opt) => {
                        const Icon = opt.icon;
                        const active = privacy === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setPrivacy(opt.id)}
                            className={`min-h-[42px] px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                              active
                                ? 'bg-[#19304d] border-[#38bdf8] text-[#38bdf8]'
                                : 'bg-[#0a101d] border-[#22304b] text-slate-300'
                            }`}
                          >
                            <Icon className="w-3.5 h-3.5" />
                            <span>{opt.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-2 pt-2">
                    <button
                      type="button"
                      data-sfx="cancel"
                      onClick={() => setStep('pick_channels')}
                      className="min-h-[42px] px-4 rounded-xl text-xs font-bold text-slate-300 hover:bg-[#1e2942] cursor-pointer"
                    >
                      {tx(language, "Cancel", "Batal")}
                    </button>
                    <button
                      type="button"
                      data-sfx="confirm"
                      disabled={!title.trim()}
                      onClick={handleCreate}
                      data-testid="new_category_create_btn"
                      className="min-h-[42px] px-5 rounded-xl bg-[#2596be] hover:bg-[#38bdf8] disabled:opacity-40 text-[#050811] text-xs font-black cursor-pointer"
                    >
                      {editingCategory
                        ? tx(language, "Save", "Simpan")
                        : tx(language, "Create", "Buat")}
                    </button>
                  </div>
                </AnimatedModalDialog>
              </div>
            )}
          </div>
        </AnimatedBackdrop>
      )}
    </AnimatePresence>,
    document.body
  );
};
