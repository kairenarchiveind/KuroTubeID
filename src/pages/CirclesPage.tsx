import React, { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Globe, KeyRound, Lock, Plus, Search, Users } from 'lucide-react';
import { authService, AuthUser } from '../services';
import {
  createCircle,
  joinCircleByInviteCode,
  listDiscoverableCircles,
  subscribeCirclesList,
} from '../services/socialService';
import { getLocalizedZoneList } from '../data/zones';
import { CircleDoc, CircleType } from '../types';
import { Modal } from '../components/common/Overlays';
import { Button } from '../components/common/Button';
import { safeMediaUrl, useMediaUrl } from '../hooks/useMediaUrl';
import { useToastStore } from '../store/useToastStore';
import { AnimatedTabContent } from '../components/common/MotionPrimitives';
import { soundManager } from '../services/soundManager';
import { useT } from '../i18n';

const CircleCardMedia: React.FC<{ src: string; alt: string; className?: string }> = ({
  src,
  alt,
  className,
}) => {
  const resolved = useMediaUrl(src);
  const safeSrc = safeMediaUrl(resolved, src) || './thumbnails/avatar_crest.jpg';
  return <img src={safeSrc} alt={alt} className={className} />;
};

export const CirclesPage: React.FC = () => {
  const navigate = useNavigate();
  const { language, t, tf } = useT();
  const localizedZones = getLocalizedZoneList(language);
  const addToast = useToastStore((s) => s.addToast);
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(() => authService.getCurrentUser());

  const [tab, setTab] = useState<'discover' | 'mine'>('discover');
  const [typeFilter, setTypeFilter] = useState<CircleType | 'all'>('all');
  const [query, setQuery] = useState('');
  const [inviteCode, setInviteCode] = useState('');
  const [circles, setCircles] = useState<CircleDoc[]>([]);
  const [loading, setLoading] = useState(true);

  const [createOpen, setCreateOpen] = useState(false);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [circleType, setCircleType] = useState<CircleType>('anime');
  const [zoneId, setZoneId] = useState('anime');
  const [topicTag, setTopicTag] = useState('');
  const [visibility, setVisibility] = useState<'public' | 'private'>('public');
  const [rulesText, setRulesText] = useState(() =>
    t(
      'Be friendly & respect fellow members\nNo untagged spoilers',
      'Bersikap ramah & hormati sesama anggota\nDilarang spoiler tanpa tag'
    )
  );
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    return authService.onAuthStateChanged(setCurrentUser);
  }, []);

  const loadCircles = useCallback(async () => {
    setLoading(true);
    try {
      const list = await listDiscoverableCircles({
        query,
        type: typeFilter,
        onlyMine: tab === 'mine',
      });
      setCircles(list);
    } finally {
      setLoading(false);
    }
  }, [query, typeFilter, tab]);

  useEffect(() => {
    loadCircles();
  }, [loadCircles, currentUser?.id]);

  useEffect(() => {
    return subscribeCirclesList(() => {
      loadCircles();
    });
  }, [loadCircles]);

  const handleJoinInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteCode.trim()) return;
    try {
      const joined = await joinCircleByInviteCode(inviteCode.trim());
      soundManager.playConfirm();
      setInviteCode('');
      navigate(`/circles/${joined.id}`);
    } catch {
      // No floating popup notifications
    }
  };

  const handleCreate = async () => {
    setSubmitting(true);
    try {
      const created = await createCircle({
        name,
        description,
        type: circleType,
        zoneId,
        topicTag: topicTag || name,
        visibility,
        rules: rulesText.split('\n').map((s) => s.trim()).filter(Boolean),
      });
      soundManager.playConfirm();
      addToast(tf("circleCreated", "Circle \"{name}\" berhasil dibuat!", { name: created.name }), 'success');
      setCreateOpen(false);
      setName('');
      setDescription('');
      navigate(`/circles/${created.id}`);
    } catch (err: any) {
      addToast(err?.message || t('Failed to create Circle.', 'Gagal membuat Circle.'), 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full min-w-0 max-w-lg mx-auto px-3 py-4 pb-24 font-['KuroFont'] space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h1 className="text-xl font-black text-white flex items-center gap-2">
            <Users className="w-5 h-5 text-[#f472b6]" />
            <span>{t('Circles & Communities', 'Circle & Komunitas')}</span>
          </h1>
          <p className="text-xs text-slate-400">
            {t(
              'Anime fan clubs, curated topics, chat rooms & watch party events.',
              'Klub penggemar anime, topik kurasi, ruang chat & acara nonton bareng.'
            )}
          </p>
        </div>

        <button
          type="button"
          data-sfx={currentUser ? 'confirm' : 'navigation'}
          onClick={() => {
            if (!currentUser) {
              navigate('/login');
              return;
            }
            setCreateOpen(true);
          }}
          data-testid="create_circle_button"
          className="kuro-press min-h-[44px] px-3.5 rounded-xl bg-gradient-to-r from-[#2596be] to-[#38bdf8] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>{t('Create Circle', 'Buat Circle')}</span>
        </button>
      </div>

      {/* Invite Code Join Strip */}
      <form
        onSubmit={handleJoinInvite}
        className="p-2.5 rounded-2xl bg-[#0c1220] border border-[#242e44] flex items-center gap-2"
      >
        <KeyRound className="w-4 h-4 text-[#38bdf8] shrink-0 ml-1" />
        <input
          type="text"
          value={inviteCode}
          onChange={(e) => setInviteCode(e.target.value.toUpperCase())}
          placeholder={t('Have an invite code? Enter code...', 'Punya kode undangan? Masukkan kode...')}
          className="flex-1 bg-transparent text-xs text-white outline-none uppercase"
        />
        <button
          type="submit"
          data-sfx="none"
          className="px-3 py-1.5 rounded-xl bg-[#2596be] text-white text-xs font-bold cursor-pointer shrink-0"
        >
          {t('Join', 'Gabung')}
        </button>
      </form>

      {/* Tabs + Search + Type Filter */}
      <div className="space-y-2.5">
        <div className="relative grid grid-cols-2 p-1 rounded-xl bg-[#0c1220] border border-[#242e44] overflow-hidden">
          <div
            aria-hidden="true"
            style={{ transform: `translate3d(${(tab === 'mine' ? 1 : 0) * 100}%, 0, 0)` }}
            className={`pointer-events-none absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-lg transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              tab === 'mine' ? 'bg-[#f472b6]' : 'bg-[#2596be]'
            }`}
          />
          <button
            type="button"
            data-sfx="regular"
            onClick={() => setTab('discover')}
            className={`kuro-press relative z-10 min-h-[40px] rounded-lg text-xs font-bold transition-colors duration-150 cursor-pointer ${
              tab === 'discover' ? 'text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            {t('Explore Circles', 'Jelajahi Circle')}
          </button>
          <button
            type="button"
            data-sfx="regular"
            onClick={() => setTab('mine')}
            className={`kuro-press relative z-10 min-h-[40px] rounded-lg text-xs font-bold transition-colors duration-150 cursor-pointer ${
              tab === 'mine' ? 'text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            {t('My Circles', 'Circle Saya')}
          </button>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex-1 flex items-center gap-2 px-3 py-2 rounded-xl bg-[#0c1220] border border-[#242e44]">
            <Search className="w-4 h-4 text-[#38bdf8]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('Search circle name or #topic...', 'Cari nama circle atau #topik...')}
              className="flex-1 bg-transparent text-xs text-white outline-none"
            />
          </div>
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value as any)}
            className="rounded-xl bg-[#0c1220] border border-[#242e44] px-3 py-2 text-xs text-white outline-none"
          >
            <option value="all">{t('All', 'Semua')}</option>
            <option value="anime">Anime</option>
            <option value="topic">{t('Topic', 'Topik')}</option>
            <option value="channel">{t('Channel', 'Kanal')}</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="p-8 text-center text-xs text-slate-400">{t('Loading Circles...', 'Memuat daftar Circle...')}</div>
      ) : (
        <AnimatedTabContent
          tabKey={`${tab}_${typeFilter}`}
          direction={tab === 'mine' ? 1 : -1}
        >
          {circles.length === 0 ? (
            <div className="p-8 rounded-2xl bg-[#0c1220] border border-[#242e44] text-center space-y-2">
              <p className="text-sm font-bold text-white">{t('No Circles found yet', 'Belum ada Circle yang ditemukan')}</p>
              <p className="text-xs text-slate-400">
                {t(
                  'Create your first Circle for anime, discussion topics, or channel fan clubs!',
                  'Buat Circle pertama Anda untuk anime, topik diskusi, atau klub penggemar kanal!'
                )}
              </p>
            </div>
          ) : (
            <div className="space-y-3">
          {circles.map((c) => (
            <div
              key={c.id}
              data-sfx="navigation"
              onClick={() => navigate(`/circles/${c.id}`)}
              className="kuro-press rounded-2xl bg-[#0c1220] hover:bg-[#131b2e] border border-[#242e44] overflow-hidden cursor-pointer transition-colors"
            >
              <div className="h-20 relative bg-[#141824]">
                <CircleCardMedia
                  src={c.bannerUrl}
                  alt={c.name}
                  className="w-full h-full object-cover opacity-65"
                />
                <span className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-black/75 border border-white/10 text-[10px] font-bold text-slate-200 inline-flex items-center gap-1">
                  {c.visibility === 'private' ? (
                    <Lock className="w-3 h-3 text-amber-400" />
                  ) : (
                    <Globe className="w-3 h-3 text-[#38bdf8]" />
                  )}
                  {c.visibility === 'private' ? t('Private', 'Privat') : t('Public', 'Publik')}
                </span>
              </div>
              <div className="p-3.5 -mt-6 relative flex items-end gap-3">
                <CircleCardMedia
                  src={c.avatarUrl}
                  alt={c.name}
                  className="w-12 h-12 rounded-2xl object-cover border-2 border-[#0c1220] bg-slate-900 shrink-0"
                />
                <div className="min-w-0 flex-1 pt-4">
                  <div className="flex items-center gap-2">
                    <h2 className="text-sm font-black text-white truncate">{c.name}</h2>
                    <span className="px-1.5 py-0.5 rounded bg-[#2596be]/20 text-[#38bdf8] text-[9px] font-bold uppercase shrink-0">
                      {c.type}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 truncate">
                    {tf("membersPosts", "{membersCount} anggota • {postsCount} postingan • #{topicTag}", { membersCount: c.membersCount, postsCount: c.postsCount, topicTag: c.topicTag })}
                  </p>
                </div>
              </div>
              <p className="px-3.5 pb-3.5 text-xs text-slate-300 line-clamp-2">{c.description}</p>
            </div>
          ))}
            </div>
          )}
        </AnimatedTabContent>
      )}

      {/* Create Circle Modal */}
      <Modal
        isOpen={createOpen}
        onClose={() => setCreateOpen(false)}
        size="md"
        title={t('Create New Community Circle', 'Buat Circle Komunitas Baru')}
        footer={
          <>
            <Button type="button" variant="ghost" size="sm" data-sfx="cancel" onClick={() => setCreateOpen(false)}>
              {t('Cancel', 'Batal')}
            </Button>
            <Button
              type="button"
              variant="primary"
              size="sm"
              data-sfx="none"
              isLoading={submitting}
              data-testid="submit_create_circle"
              onClick={handleCreate}
            >
              {t('Create Circle', 'Buat Circle')}
            </Button>
          </>
        }
      >
        <div className="space-y-3 text-xs">
          <div>
            <label className="font-bold text-slate-300 block mb-1">{t('Circle Name', 'Nama Circle')}</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t('Example: Mecha Anime Fan Club', 'Contoh: Klub Penggemar Anime Mecha')}
              className="w-full rounded-xl bg-[#0b1120] border border-[#242e44] px-3 py-2 text-white outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="font-bold text-slate-300 block mb-1">{t('Circle Category', 'Kategori Circle')}</label>
              <select
                value={circleType}
                onChange={(e) => setCircleType(e.target.value as CircleType)}
                className="w-full rounded-xl bg-[#0b1120] border border-[#242e44] px-2.5 py-2 text-white outline-none"
              >
                <option value="anime">{t('Anime / Series', 'Anime / Seri')}</option>
                <option value="topic">{t('General Topic', 'Topik Umum')}</option>
                <option value="channel">{t('Channel Club', 'Klub Kanal')}</option>
              </select>
            </div>
            <div>
              <label className="font-bold text-slate-300 block mb-1">{t('Visibility', 'Visibilitas')}</label>
              <select
                value={visibility}
                onChange={(e) => setVisibility(e.target.value as 'public' | 'private')}
                className="w-full rounded-xl bg-[#0b1120] border border-[#242e44] px-2.5 py-2 text-white outline-none"
              >
                <option value="public">{t('Public (Instant Join)', 'Publik (Langsung Gabung)')}</option>
                <option value="private">{t('Private (Approval / Code)', 'Privat (Persetujuan / Kode)')}</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="font-bold text-slate-300 block mb-1">{t('Related Zone', 'Zona Terkait')}</label>
              <select
                value={zoneId}
                onChange={(e) => setZoneId(e.target.value)}
                className="w-full rounded-xl bg-[#0b1120] border border-[#242e44] px-2.5 py-2 text-white outline-none"
              >
                {localizedZones.map((z) => (
                  <option key={z.id} value={z.id}>
                    {z.nameEn}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="font-bold text-slate-300 block mb-1">{t('Topic Tag', 'Tagar Topik')}</label>
              <input
                type="text"
                value={topicTag}
                onChange={(e) => setTopicTag(e.target.value)}
                placeholder="anime"
                className="w-full rounded-xl bg-[#0b1120] border border-[#242e44] px-3 py-2 text-white outline-none"
              />
            </div>
          </div>

          <div>
            <label className="font-bold text-slate-300 block mb-1">{t('Description', 'Deskripsi')}</label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={t('Describe the focus of this circle...', 'Ceritakan fokus diskusi circle ini...')}
              className="w-full rounded-xl bg-[#0b1120] border border-[#242e44] px-3 py-2 text-white outline-none resize-none"
            />
          </div>

          <div>
            <label className="font-bold text-slate-300 block mb-1">{t('Rules (1 per line)', 'Aturan (1 per baris)')}</label>
            <textarea
              rows={2}
              value={rulesText}
              onChange={(e) => setRulesText(e.target.value)}
              className="w-full rounded-xl bg-[#0b1120] border border-[#242e44] px-3 py-2 text-white outline-none resize-none"
            />
          </div>
        </div>
      </Modal>
    </div>
  );
};
