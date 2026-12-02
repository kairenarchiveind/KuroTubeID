import React, { useCallback, useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Eye,
  EyeOff,
  Plus,
  ShieldAlert,
  Sparkles,
  Trash2,
  XCircle,
} from 'lucide-react';
import {
  XRayCardCategory,
  XRayCardDoc,
  XRaySuggestionDoc,
} from '../../types';
import {
  deleteXRayCard,
  getVideoXRayCards,
  getXRaySuggestionQueue,
  reorderXRayCards,
  reviewXRaySuggestion,
  upsertXRayCard,
  validateXRayCardInput,
  XRAY_CATEGORY_META,
} from '../../services/xrayService';
import { useToastStore } from '../../store/useToastStore';
import { soundManager } from '../../services/soundManager';
import { StudioSheetModal } from './StudioDetailSheets';
import { useT } from '../../i18n';

interface XRayAuthoringSheetProps {
  videoId: string;
  videoDuration: number;
  onClose: () => void;
  onChanged?: (cards: XRayCardDoc[]) => void;
}

const CATEGORIES: XRayCardCategory[] = [
  'character',
  'voice_actor',
  'music_track',
  'location',
  'trivia',
];

export const XRayAuthoringSheet: React.FC<XRayAuthoringSheetProps> = ({
  videoId,
  videoDuration,
  onClose,
  onChanged,
}) => {
  const { language, t, tf } = useT();
  const addToast = useToastStore((s) => s.addToast);
  const [tab, setTab] = useState<'cards' | 'suggestions'>('cards');
  const [cards, setCards] = useState<XRayCardDoc[]>([]);
  const [suggestions, setSuggestions] = useState<XRaySuggestionDoc[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);

  // Form state for create / edit
  const [editingId, setEditingId] = useState<string | null>(null);
  const [category, setCategory] = useState<XRayCardCategory>('character');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [linkUrl, setLinkUrl] = useState('');
  const [startSec, setStartSec] = useState('0');
  const [endSec, setEndSec] = useState(String(Math.min(Math.max(5, videoDuration || 30), 15)));
  const [isSpoiler, setIsSpoiler] = useState(false);
  const [status, setStatus] = useState<'published' | 'draft'>('published');
  const [editingSuggestionId, setEditingSuggestionId] = useState<string | null>(null);

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [cardList, suggList] = await Promise.all([
        getVideoXRayCards(videoId, { includeUnpublished: true }),
        getXRaySuggestionQueue({ videoId, status: 'pending' }),
      ]);
      setCards(cardList);
      setSuggestions(suggList);
      onChanged?.(cardList.filter((c) => c.status === 'published'));
    } finally {
      setLoading(false);
    }
  }, [videoId, onChanged]);

  useEffect(() => {
    void loadAll();
  }, [loadAll]);

  const resetForm = () => {
    setEditingId(null);
    setEditingSuggestionId(null);
    setCategory('character');
    setTitle('');
    setDescription('');
    setImageUrl('');
    setLinkUrl('');
    setStartSec('0');
    setEndSec(String(Math.min(Math.max(5, videoDuration || 30), 15)));
    setIsSpoiler(false);
    setStatus('published');
  };

  const handleEditCard = (c: XRayCardDoc) => {
    setEditingId(c.id);
    setEditingSuggestionId(null);
    setCategory(c.category);
    setTitle(c.title);
    setDescription(c.description);
    setImageUrl(c.imageUrl || '');
    setLinkUrl(c.linkUrl || '');
    setStartSec(String(c.startSec));
    setEndSec(String(c.endSec));
    setIsSpoiler(Boolean(c.isSpoiler));
    setStatus(c.status === 'draft' ? 'draft' : 'published');
    setTab('cards');
  };

  const liveValidation = validateXRayCardInput(
    {
      category,
      title,
      description,
      imageUrl,
      linkUrl,
      startSec: Number(startSec),
      endSec: Number(endSec),
    },
    {
      videoDurationSec: videoDuration,
      existingCards: cards,
      editingCardId: editingId || undefined,
    }
  );

  const handleSaveCard = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    try {
      if (editingSuggestionId) {
        await reviewXRaySuggestion(editingSuggestionId, 'edit_approve', {
          category,
          title,
          description,
          imageUrl: imageUrl.trim() || undefined,
          linkUrl: linkUrl.trim() || undefined,
          startSec: Number(startSec),
          endSec: Number(endSec),
          isSpoiler,
        });
        soundManager.playConfirm();
        addToast(t('X-Ray suggestion edited & published.', 'Saran X-Ray disunting & diterbitkan.'), 'success');
      } else {
        const res = await upsertXRayCard({
          id: editingId || undefined,
          videoId,
          category,
          title,
          description,
          imageUrl: imageUrl.trim() || undefined,
          linkUrl: linkUrl.trim() || undefined,
          startSec: Number(startSec),
          endSec: Number(endSec),
          isSpoiler,
          status,
          videoDurationSec: videoDuration,
        });
        soundManager.playConfirm();
        if (res.warnings.length > 0) {
          addToast(res.warnings[0], 'info');
        } else {
          addToast(
            editingId
              ? t('X-Ray card updated.', 'Kartu X-Ray diperbarui.')
              : t('X-Ray card added.', 'Kartu X-Ray ditambahkan.'),
            'success'
          );
        }
      }
      resetForm();
      await loadAll();
    } catch (err: any) {
      addToast(err?.message || t('Failed to save X-Ray card.', 'Gagal menyimpan kartu X-Ray.'), 'error');
    } finally {
      setBusy(false);
    }
  };

  const handleMove = async (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= cards.length) return;
    const ids = cards.map((c) => c.id);
    const [removed] = ids.splice(index, 1);
    ids.splice(target, 0, removed);
    try {
      await reorderXRayCards(videoId, ids);
      await loadAll();
    } catch (err: any) {
      addToast(err?.message || t('Failed to reorder cards.', 'Gagal mengubah urutan.'), 'error');
    }
  };

  const handleTogglePublished = async (c: XRayCardDoc) => {
    try {
      await upsertXRayCard({
        id: c.id,
        videoId,
        category: c.category,
        title: c.title,
        description: c.description,
        imageUrl: c.imageUrl,
        linkUrl: c.linkUrl,
        startSec: c.startSec,
        endSec: c.endSec,
        isSpoiler: c.isSpoiler,
        status: c.status === 'published' ? 'draft' : 'published',
        videoDurationSec: videoDuration,
      });
      await loadAll();
    } catch (err: any) {
      addToast(err?.message || t('Failed to update status.', 'Gagal mengubah status.'), 'error');
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteXRayCard(id);
      if (editingId === id) resetForm();
      soundManager.playCancel();
      await loadAll();
    } catch (err: any) {
      addToast(err?.message || t('Failed to delete X-Ray card.', 'Gagal menghapus kartu X-Ray.'), 'error');
    }
  };

  const handleQuickReviewSuggestion = async (
    s: XRaySuggestionDoc,
    decision: 'approve' | 'reject'
  ) => {
    try {
      await reviewXRaySuggestion(s.id, decision);
      soundManager.playConfirm();
      addToast(
        decision === 'approve'
          ? tf("cardPublishedToXRay", "Kartu \"{title}\" diterbitkan ke X-Ray!", { title: s.title })
          : t(`Suggestion "${s.title}" rejected.`, `Saran "${s.title}" ditolak.`),
        'info'
      );
      await loadAll();
    } catch (err: any) {
      addToast(err?.message || t('Failed to process suggestion.', 'Gagal memproses saran.'), 'error');
    }
  };

  const handleEditSuggestion = (s: XRaySuggestionDoc) => {
    setEditingId(null);
    setEditingSuggestionId(s.id);
    setCategory(s.category);
    setTitle(s.title);
    setDescription(s.description);
    setImageUrl(s.imageUrl || '');
    setLinkUrl(s.linkUrl || '');
    setStartSec(String(s.startSec));
    setEndSec(String(s.endSec));
    setIsSpoiler(Boolean(s.isSpoiler));
    setStatus('published');
    setTab('cards');
  };

  return (
    <StudioSheetModal
      title={t('X-Ray Info Cards', 'Kartu Info X-Ray')}
      subtitle={t(
        'Add character, voice actor, music, location & trivia details on the timeline',
        'Tambahkan detail karakter, pengisi suara, musik, lokasi & trivia di timeline'
      )}
      onClose={onClose}
    >
      <div className="grid grid-cols-2 gap-1.5">
        <button
          type="button"
          onClick={() => setTab('cards')}
          data-testid="studio_xray_tab_cards"
          className={`min-h-[40px] rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
            tab === 'cards'
              ? 'bg-white text-[#050811] border-white'
              : 'bg-[#111827] text-slate-300 border-[#242e44]'
          }`}
        >
          {t('Video Cards', 'Kartu Video')} ({cards.length})
        </button>
        <button
          type="button"
          onClick={() => setTab('suggestions')}
          data-testid="studio_xray_tab_suggestions"
          className={`min-h-[40px] rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
            tab === 'suggestions'
              ? 'bg-white text-[#050811] border-white'
              : 'bg-[#111827] text-slate-300 border-[#242e44]'
          }`}
        >
          {t('Viewer Suggestions', 'Saran Penonton')} ({suggestions.length})
        </button>
      </div>

      {tab === 'cards' ? (
        <div className="space-y-4">
          <form
            onSubmit={handleSaveCard}
            className="p-3.5 rounded-2xl bg-[#111827] border border-[#242e44] space-y-2.5"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="text-xs font-bold text-[#38bdf8] flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" />
                <span>
                  {editingSuggestionId
                    ? t('Edit & Approve X-Ray Suggestion', 'Sunting & Setujui Saran X-Ray')
                    : editingId
                    ? t('Edit X-Ray Card', 'Edit Kartu X-Ray')
                    : t('Add New X-Ray Card', 'Tambah Kartu X-Ray Baru')}
                </span>
              </div>
              {(editingId || editingSuggestionId) && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="text-[11px] text-slate-400 hover:text-white cursor-pointer"
                >
                  {t('Cancel Edit', 'Batal Edit')}
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as XRayCardCategory)}
                aria-label={t('X-Ray card category', 'Kategori kartu X-Ray')}
                className="min-h-[40px] rounded-xl bg-[#070b14] border border-[#242e44] px-2.5 text-xs text-white"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {language === 'id' ? XRAY_CATEGORY_META[c].labelId : XRAY_CATEGORY_META[c].labelEn}
                  </option>
                ))}
              </select>

              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as 'published' | 'draft')}
                aria-label={t('X-Ray publish status', 'Status publikasi X-Ray')}
                disabled={Boolean(editingSuggestionId)}
                className="min-h-[40px] rounded-xl bg-[#070b14] border border-[#242e44] px-2.5 text-xs text-white"
              >
                <option value="published">{t('Published', 'Terbit (Published)')}</option>
                <option value="draft">{t('Draft (Hidden)', 'Draf (Disembunyikan)')}</option>
              </select>
            </div>

            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={t('Title (e.g. Frieren, Sawano Hiroyuki — OST)', 'Judul (mis. Frieren, Sawano Hiroyuki — OST)')}
              data-testid="studio_xray_title_input"
              className="w-full min-h-[40px] rounded-xl bg-[#070b14] border border-[#242e44] px-3 text-xs text-white"
            />

            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={t('Scene context description...', 'Deskripsi informasi konteks adegan ini...')}
              data-testid="studio_xray_desc_input"
              className="w-full rounded-xl bg-[#070b14] border border-[#242e44] p-2.5 text-xs text-white resize-none"
            />

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[10px] text-slate-400 mb-1">{t('Start (seconds)', 'Mulai (detik)')}</label>
                <input
                  type="number"
                  min={0}
                  step="0.5"
                  value={startSec}
                  onChange={(e) => setStartSec(e.target.value)}
                  data-testid="studio_xray_start_input"
                  className="w-full min-h-[38px] rounded-xl bg-[#070b14] border border-[#242e44] px-2.5 text-xs text-white"
                />
              </div>
              <div>
                <label className="block text-[10px] text-slate-400 mb-1">
                  {tf("endSecondsMaxS", "Selesai (detik, maks {value1}s)", { value1: Math.round(videoDuration || 60) })}
                </label>
                <input
                  type="number"
                  min={0.5}
                  step="0.5"
                  value={endSec}
                  onChange={(e) => setEndSec(e.target.value)}
                  data-testid="studio_xray_end_input"
                  className="w-full min-h-[38px] rounded-xl bg-[#070b14] border border-[#242e44] px-2.5 text-xs text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <input
                type="text"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder={t('Optional image URL (https://... or ./...)', 'URL gambar opsional (https://... atau ./...)')}
                className="w-full min-h-[38px] rounded-xl bg-[#070b14] border border-[#242e44] px-2.5 text-xs text-white"
              />
              <input
                type="text"
                value={linkUrl}
                onChange={(e) => setLinkUrl(e.target.value)}
                placeholder={t('Optional link (https://... or /watch/...)', 'Tautan opsional (https://... atau /watch/...)')}
                className="w-full min-h-[38px] rounded-xl bg-[#070b14] border border-[#242e44] px-2.5 text-xs text-white"
              />
            </div>

            <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={isSpoiler}
                onChange={(e) => setIsSpoiler(e.target.checked)}
                className="rounded border-slate-600"
              />
              <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
              <span>{t('Mark as Spoiler (follows Spoiler Guard rules)', 'Tandai sebagai Spoiler (ikut aturan Spoiler Guard)')}</span>
            </label>

            {title.trim() && !liveValidation.valid && (
              <div className="text-[11px] text-rose-300 bg-rose-950/50 border border-rose-500/30 rounded-xl px-2.5 py-2">
                {liveValidation.errors[0]}
              </div>
            )}
            {liveValidation.warnings.length > 0 && (
              <div className="text-[11px] text-amber-300 bg-amber-950/40 border border-amber-500/30 rounded-xl px-2.5 py-2">
                {liveValidation.warnings[0]}
              </div>
            )}

            <button
              type="submit"
              disabled={busy || !liveValidation.valid}
              data-testid="studio_xray_save_btn"
              className="w-full min-h-[42px] rounded-xl bg-[#2596be] hover:bg-[#38bdf8] disabled:opacity-45 text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>
                {editingSuggestionId
                  ? t('Approve & Publish Card', 'Setujui & Terbitkan Kartu')
                  : editingId
                  ? t('Save Card Changes', 'Simpan Perubahan Kartu')
                  : t('Add X-Ray Card', 'Tambahkan Kartu X-Ray')}
              </span>
            </button>
          </form>

          {loading ? (
            <div className="h-20 rounded-xl bg-[#111827] animate-pulse" />
          ) : cards.length === 0 ? (
            <div className="text-center text-xs text-slate-400 py-5">
              {t('No X-Ray cards for this video yet.', 'Belum ada kartu X-Ray untuk video ini.')}
            </div>
          ) : (
            <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
              {cards.map((c, idx) => (
                <div
                  key={c.id}
                  data-testid={`studio_xray_card_${c.id}`}
                  className="p-2.5 rounded-xl bg-[#111827] border border-[#242e44] flex items-center justify-between gap-2"
                >
                  <button
                    type="button"
                    onClick={() => handleEditCard(c)}
                    className="flex-1 min-w-0 text-left cursor-pointer"
                  >
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="px-1.5 py-0.5 rounded bg-[#183148] text-[#38bdf8] text-[10px] font-bold">
                        {language === 'id' ? XRAY_CATEGORY_META[c.category].labelId : XRAY_CATEGORY_META[c.category].labelEn}
                      </span>
                      <span className="text-[10px] font-mono text-slate-400">
                        {c.startSec}s–{c.endSec}s
                      </span>
                      {c.status !== 'published' && (
                        <span className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 text-[10px] font-semibold">
                          {t('DRAFT', 'DRAF')}
                        </span>
                      )}
                      {c.isSpoiler && (
                        <span className="px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-300 text-[10px] font-semibold">
                          SPOILER
                        </span>
                      )}
                    </div>
                    <div className="text-xs font-bold text-white truncate mt-0.5">{c.title}</div>
                  </button>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => void handleMove(idx, -1)}
                      disabled={idx === 0}
                      aria-label={t('Move up', 'Naikkan urutan')}
                      className="min-w-[34px] min-h-[34px] rounded-lg hover:bg-white/10 disabled:opacity-30 flex items-center justify-center cursor-pointer"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleMove(idx, 1)}
                      disabled={idx === cards.length - 1}
                      aria-label={t('Move down', 'Turunkan urutan')}
                      className="min-w-[34px] min-h-[34px] rounded-lg hover:bg-white/10 disabled:opacity-30 flex items-center justify-center cursor-pointer"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleTogglePublished(c)}
                      aria-label={c.status === 'published' ? t('Hide draft', 'Sembunyikan draf') : t('Publish', 'Terbitkan')}
                      className="min-w-[34px] min-h-[34px] rounded-lg hover:bg-white/10 flex items-center justify-center text-slate-300 cursor-pointer"
                    >
                      {c.status === 'published' ? (
                        <Eye className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <EyeOff className="w-3.5 h-3.5 text-slate-400" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleDelete(c.id)}
                      aria-label={`${t('Delete card', 'Hapus kartu')} ${c.title}`}
                      className="min-w-[34px] min-h-[34px] rounded-lg hover:bg-rose-500/15 text-rose-300 flex items-center justify-center cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-2.5 max-h-96 overflow-y-auto">
          {suggestions.length === 0 ? (
            <div className="text-center text-xs text-slate-400 py-8">
              {t('No community X-Ray suggestions awaiting review.', 'Belum ada saran X-Ray komunitas yang menunggu tinjauan.')}
            </div>
          ) : (
            suggestions.map((s) => (
              <div
                key={s.id}
                className="p-3 rounded-xl bg-[#111827] border border-[#242e44] space-y-2"
              >
                <div className="flex items-center justify-between text-[10px] text-slate-400">
                  <span className="font-bold text-[#38bdf8]">
                    {language === 'id' ? XRAY_CATEGORY_META[s.category].labelId : XRAY_CATEGORY_META[s.category].labelEn} • {s.startSec}s–{s.endSec}s
                  </span>
                  <span>{t('By', 'Oleh')} {s.proposerName}</span>
                </div>
                <div className="text-xs font-bold text-white">{s.title}</div>
                <p className="text-[11px] text-slate-300">{s.description}</p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  <button
                    type="button"
                    onClick={() => void handleQuickReviewSuggestion(s, 'approve')}
                    className="min-h-[34px] px-3 rounded-lg bg-emerald-600 text-white text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {t('Approve', 'Setujui')}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleEditSuggestion(s)}
                    className="min-h-[34px] px-3 rounded-lg bg-[#183148] text-[#38bdf8] text-[11px] font-bold cursor-pointer"
                  >
                    {t('Edit & Approve', 'Edit & Setujui')}
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleQuickReviewSuggestion(s, 'reject')}
                    className="min-h-[34px] px-3 rounded-lg bg-rose-600/20 text-rose-200 text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <XCircle className="w-3.5 h-3.5" />
                    {t('Reject', 'Tolak')}
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </StudioSheetModal>
  );
};
