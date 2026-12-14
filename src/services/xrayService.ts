import { authService, dataService } from './index';
import { generateId } from './local/crypto';
import { idbDeleteWhere } from './local/indexedDb';
import {
  Language,
  SpoilerGuardSettings,
  VideoDoc,
  XRayCardCategory,
  XRayCardDoc,
  XRayCardStatus,
  XRaySuggestionDoc,
} from '../types';
import {
  SpoilerEvaluationResult,
  evaluateSpoilerProtection,
  getSpoilerSettings,
} from './spoilerGuardService';
import { getLocaleServices, normalizeLanguage, tx, txf } from '../i18n';
import { enSeed } from '../i18n/locales/en';
import { useAppStore } from '../store/useAppStore';

export const XRAY_CATEGORY_META: Record<
  XRayCardCategory,
  { labelId: string; labelEn: string }
> = {
  character: { labelId: 'Karakter', labelEn: enSeed.services.xrayCategories.character },
  voice_actor: { labelId: 'Pengisi Suara', labelEn: enSeed.services.xrayCategories.voice_actor },
  music_track: { labelId: 'Musik / OST', labelEn: enSeed.services.xrayCategories.music_track },
  location: { labelId: 'Lokasi / Latar', labelEn: enSeed.services.xrayCategories.location },
  trivia: { labelId: 'Trivia', labelEn: enSeed.services.xrayCategories.trivia },
};

export function getLocalizedXRayCategoryLabel(
  category: XRayCardCategory,
  language?: Language | string | null
): string {
  const norm = normalizeLanguage(language);
  const meta = XRAY_CATEGORY_META[category];
  return getLocaleServices(norm).xrayCategories?.[category] || meta?.labelEn || category;
}

export interface XRayValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
}

export function sanitizeXRayUrl(raw?: string): string | undefined {
  const trimmed = (raw || '').trim();
  if (!trimmed) return undefined;
  if (trimmed.startsWith('/') || trimmed.startsWith('#/')) return trimmed;
  if (trimmed.startsWith('blob:') || trimmed.startsWith('data:image/')) return trimmed;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString();
    }
  } catch {
    return undefined;
  }
  return undefined;
}

export function validateXRayCardInput(
  input: {
    title?: string;
    description?: string;
    category?: XRayCardCategory;
    startSec: number;
    endSec: number;
    imageUrl?: string;
    linkUrl?: string;
  },
  options?: {
    videoDurationSec?: number;
    existingCards?: XRayCardDoc[];
    editingCardId?: string;
  }
): XRayValidationResult {
  const lang = useAppStore.getState().language;
  const errors: string[] = [];
  const warnings: string[] = [];

  if (!input.title || !input.title.trim()) {
    errors.push(tx(lang, 'X-Ray card title is required.', 'Judul kartu X-Ray wajib diisi.'));
  } else if (input.title.trim().length > 80) {
    errors.push(tx(lang, 'X-Ray card title must be 80 characters or fewer.', 'Judul kartu X-Ray maksimal 80 karakter.'));
  }

  if (!input.description || !input.description.trim()) {
    errors.push(tx(lang, 'Short X-Ray card description is required.', 'Deskripsi singkat kartu X-Ray wajib diisi.'));
  }

  const allowedCats: XRayCardCategory[] = [
    'character',
    'voice_actor',
    'music_track',
    'location',
    'trivia',
  ];
  if (!input.category || !allowedCats.includes(input.category)) {
    errors.push(tx(lang, 'Invalid X-Ray card category.', 'Kategori kartu X-Ray tidak valid.'));
  }

  const start = Number(input.startSec);
  const end = Number(input.endSec);
  if (!Number.isFinite(start) || !Number.isFinite(end) || start < 0) {
    errors.push(tx(lang, 'Start and end times must be non-negative numbers.', 'Waktu mulai dan selesai harus berupa angka non-negatif.'));
  } else if (end <= start) {
    errors.push(tx(lang, 'End time must be greater than start time.', 'Waktu selesai harus lebih besar dari waktu mulai.'));
  } else if (
    options?.videoDurationSec &&
    options.videoDurationSec > 0 &&
    end > options.videoDurationSec + 0.5
  ) {
    errors.push(
      txf(useAppStore.getState().language, "endTimeSExceedsVideoDuration", "Waktu selesai ({value1}s) melebihi durasi video ({value2}s).", { value1: Math.round(end), value2: Math.round(options.videoDurationSec) })
    );
  }

  if (input.linkUrl && input.linkUrl.trim() && !sanitizeXRayUrl(input.linkUrl)) {
    errors.push(tx(lang, 'Link must be a valid http(s) URL or internal route (/watch/...).', 'Tautan harus berupa URL http(s) atau rute internal valid (/watch/...).'));
  }

  if (input.imageUrl && input.imageUrl.trim() && !sanitizeXRayUrl(input.imageUrl)) {
    errors.push(tx(lang, 'Invalid X-Ray card image URL.', 'URL gambar kartu X-Ray tidak valid.'));
  }

  if (errors.length === 0 && options?.existingCards?.length) {
    const overlapping = options.existingCards.filter(
      (c) =>
        c.id !== options.editingCardId &&
        c.status !== 'rejected' &&
        Math.max(start, c.startSec) < Math.min(end, c.endSec)
    );
    if (overlapping.length > 0) {
      warnings.push(
        txf(useAppStore.getState().language, "timeRangeOverlapsWithOtherCard", "Rentang waktu tumpang tindih dengan {overlappingCount} kartu lain ({value2}).", { overlappingCount: overlapping.length, value2: overlapping.slice(0, 2).map((c) => c.title).join(', ') })
      );
    }
  }

  return { valid: errors.length === 0, errors, warnings };
}

export async function getVideoXRayCards(
  videoId: string,
  options?: { includeUnpublished?: boolean }
): Promise<XRayCardDoc[]> {
  if (!videoId) return [];
  const res = await dataService.queryDocuments<XRayCardDoc>('xray_cards', {
    filters: [{ field: 'videoId', op: '==', value: videoId }],
    limit: 500,
  });
  const sorted = [...res.docs].sort((a, b) => {
    if (a.startSec !== b.startSec) return a.startSec - b.startSec;
    return (a.order ?? 0) - (b.order ?? 0);
  });
  if (options?.includeUnpublished) return sorted;
  return sorted.filter((c) => c.status === 'published');
}

export async function upsertXRayCard(input: {
  id?: string;
  videoId: string;
  category: XRayCardCategory;
  title: string;
  description: string;
  imageUrl?: string;
  storagePath?: string;
  linkUrl?: string;
  startSec: number;
  endSec: number;
  isSpoiler?: boolean;
  status?: XRayCardStatus;
  order?: number;
  videoDurationSec?: number;
}): Promise<{ card: XRayCardDoc; warnings: string[] }> {
  const lang = useAppStore.getState().language;
  const user = authService.getCurrentUser();
  if (!user || user.isBanned) {
    throw new Error(tx(lang, 'Sign in with an active account to manage X-Ray cards.', 'Masuk akun aktif untuk mengelola kartu X-Ray.'));
  }

  const video = await dataService.getDocument<VideoDoc>('videos', input.videoId);
  if (!video) throw new Error(tx(lang, 'Video not found.', 'Video tidak ditemukan.'));
  if (video.ownerUid !== user.id && user.role !== 'admin') {
    throw new Error(tx(lang, 'Only the video owner can edit official X-Ray cards.', 'Hanya pemilik video yang dapat mengedit kartu X-Ray resmi.'));
  }

  const existingCards = await getVideoXRayCards(input.videoId, { includeUnpublished: true });
  const validation = validateXRayCardInput(input, {
    videoDurationSec: input.videoDurationSec ?? video.duration,
    existingCards,
    editingCardId: input.id,
  });
  if (!validation.valid) {
    throw new Error(validation.errors[0]);
  }

  const existing = input.id
    ? existingCards.find((c) => c.id === input.id)
    : undefined;
  const now = new Date().toISOString();
  const id = existing?.id || input.id || generateId('xray');

  const card: XRayCardDoc = {
    id,
    videoId: input.videoId,
    ownerUid: video.ownerUid,
    category: input.category,
    title: input.title.trim().slice(0, 80),
    description: input.description.trim().slice(0, 600),
    imageUrl: sanitizeXRayUrl(input.imageUrl),
    storagePath: input.storagePath,
    linkUrl: sanitizeXRayUrl(input.linkUrl),
    startSec: Math.round(Number(input.startSec) * 10) / 10,
    endSec: Math.round(Number(input.endSec) * 10) / 10,
    isSpoiler: Boolean(input.isSpoiler),
    status: input.status ?? existing?.status ?? 'published',
    order: input.order ?? existing?.order ?? existingCards.length,
    contributorUid: existing?.contributorUid,
    contributorName: existing?.contributorName,
    createdAt: existing?.createdAt || now,
    updatedAt: now,
  };

  await dataService.setDocument('xray_cards', id, card);
  return { card, warnings: validation.warnings };
}

export async function reorderXRayCards(
  videoId: string,
  orderedIds: string[]
): Promise<XRayCardDoc[]> {
  const user = authService.getCurrentUser();
  if (!user) throw new Error(tx(useAppStore.getState().language, 'Authentication required.', 'Autentikasi diperlukan.'));
  const existing = await getVideoXRayCards(videoId, { includeUnpublished: true });
  const byId = new Map(existing.map((c) => [c.id, c]));
  const updated: XRayCardDoc[] = [];
  const now = new Date().toISOString();

  orderedIds.forEach((id, index) => {
    const found = byId.get(id);
    if (found) {
      updated.push({ ...found, order: index, updatedAt: now });
      byId.delete(id);
    }
  });
  Array.from(byId.values()).forEach((rest) => {
    updated.push({ ...rest, order: updated.length, updatedAt: now });
  });

  for (const item of updated) {
    await dataService.setDocument('xray_cards', item.id, item);
  }
  return updated;
}

export async function deleteXRayCard(cardId: string): Promise<void> {
  const user = authService.getCurrentUser();
  if (!user) throw new Error(tx(useAppStore.getState().language, 'Authentication required.', 'Autentikasi diperlukan.'));
  await dataService.deleteDocument('xray_cards', cardId);
}

export async function deleteVideoXRayCards(videoId: string): Promise<number> {
  return idbDeleteWhere<XRayCardDoc>('xray_cards', (c) => c.videoId === videoId, 'id');
}

export function findActiveXRayCards(cards: XRayCardDoc[], timeSec: number): XRayCardDoc[] {
  const t = Number(timeSec);
  if (!Number.isFinite(t) || t < 0) return [];
  return cards.filter(
    (card) => card.status === 'published' && t >= card.startSec && t <= card.endSec
  );
}

export function searchXRayCards(
  cards: XRayCardDoc[],
  query: string,
  categoryFilter?: XRayCardCategory | 'all'
): XRayCardDoc[] {
  const q = query.trim().toLowerCase();
  return cards.filter((card) => {
    if (categoryFilter && categoryFilter !== 'all' && card.category !== categoryFilter) {
      return false;
    }
    if (!q) return true;
    return (
      card.title.toLowerCase().includes(q) ||
      card.description.toLowerCase().includes(q) ||
      card.category.toLowerCase().includes(q) ||
      XRAY_CATEGORY_META[card.category].labelId.toLowerCase().includes(q) ||
      XRAY_CATEGORY_META[card.category].labelEn.toLowerCase().includes(q)
    );
  });
}

export function evaluateXRayCardSpoiler(
  card: XRayCardDoc,
  options?: {
    settings?: SpoilerGuardSettings;
    maxReachedSec?: number;
    seriesId?: string;
    isManuallyRevealed?: boolean;
  }
): SpoilerEvaluationResult {
  const settings = options?.settings ?? getSpoilerSettings();
  return evaluateSpoilerProtection({
    settings,
    contentIsSpoiler: Boolean(card.isSpoiler),
    contentTimestampSec: card.startSec,
    maxReachedSec: options?.maxReachedSec ?? 0,
    seriesId: options?.seriesId,
    isManuallyRevealed: options?.isManuallyRevealed ?? false,
  });
}

// ---------------- Community X-Ray Suggestions & Owner Moderation ----------------

export async function submitXRaySuggestion(input: {
  videoId: string;
  category: XRayCardCategory;
  title: string;
  description: string;
  imageUrl?: string;
  linkUrl?: string;
  startSec: number;
  endSec: number;
  isSpoiler?: boolean;
}): Promise<XRaySuggestionDoc> {
  const lang = useAppStore.getState().language;
  const user = authService.getCurrentUser();
  if (!user || user.isBanned) {
    throw new Error(tx(lang, 'Sign in with an active account to submit an X-Ray card suggestion.', 'Masuk akun aktif untuk mengajukan saran kartu X-Ray.'));
  }

  const video = await dataService.getDocument<VideoDoc>('videos', input.videoId);
  if (!video) throw new Error(tx(lang, 'Video not found.', 'Video tidak ditemukan.'));

  const existing = await getVideoXRayCards(input.videoId, { includeUnpublished: true });
  const validation = validateXRayCardInput(input, {
    videoDurationSec: video.duration,
    existingCards: existing,
  });
  if (!validation.valid) {
    throw new Error(validation.errors[0]);
  }

  const now = new Date().toISOString();
  const id = generateId('xraysug');
  const suggestion: XRaySuggestionDoc = {
    id,
    videoId: video.id,
    videoTitle: video.title,
    videoOwnerUid: video.ownerUid,
    proposerUid: user.id,
    proposerName: user.displayName || user.username,
    category: input.category,
    title: input.title.trim().slice(0, 80),
    description: input.description.trim().slice(0, 600),
    imageUrl: sanitizeXRayUrl(input.imageUrl),
    linkUrl: sanitizeXRayUrl(input.linkUrl),
    startSec: Math.round(Number(input.startSec) * 10) / 10,
    endSec: Math.round(Number(input.endSec) * 10) / 10,
    isSpoiler: Boolean(input.isSpoiler),
    status: 'pending',
    createdAt: now,
    updatedAt: now,
  };

  await dataService.setDocument('xray_suggestions', id, suggestion);
  return suggestion;
}

export async function getXRaySuggestionQueue(options?: {
  videoId?: string;
  ownerUid?: string;
  status?: 'pending' | 'approved' | 'rejected' | 'all';
}): Promise<XRaySuggestionDoc[]> {
  const user = authService.getCurrentUser();
  if (!user) return [];

  const filters: { field: string; op: '=='; value: unknown }[] = [];
  if (options?.videoId) {
    filters.push({ field: 'videoId', op: '==', value: options.videoId });
  } else {
    const targetOwner = options?.ownerUid || user.id;
    if (user.role !== 'admin' || options?.ownerUid) {
      filters.push({ field: 'videoOwnerUid', op: '==', value: targetOwner });
    }
  }

  const res = await dataService.queryDocuments<XRaySuggestionDoc>('xray_suggestions', {
    filters,
    limit: 500,
  });

  return res.docs
    .filter((s) => {
      if (options?.status && options.status !== 'all' && s.status !== options.status) {
        return false;
      }
      return true;
    })
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export async function reviewXRaySuggestion(
  suggestionId: string,
  decision: 'approve' | 'edit_approve' | 'reject',
  edits?: Partial<
    Pick<
      XRaySuggestionDoc,
      'category' | 'title' | 'description' | 'imageUrl' | 'linkUrl' | 'startSec' | 'endSec' | 'isSpoiler'
    >
  >,
  note?: string
): Promise<{ suggestion: XRaySuggestionDoc; publishedCard?: XRayCardDoc }> {
  const lang = useAppStore.getState().language;
  const user = authService.getCurrentUser();
  if (!user || user.isBanned) throw new Error(tx(lang, 'Creator authentication required.', 'Autentikasi kreator diperlukan.'));

  const existing = await dataService.getDocument<XRaySuggestionDoc>(
    'xray_suggestions',
    suggestionId
  );
  if (!existing) throw new Error(tx(lang, 'X-Ray card suggestion not found.', 'Saran kartu X-Ray tidak ditemukan.'));

  if (existing.videoOwnerUid !== user.id && user.role !== 'admin') {
    throw new Error(tx(lang, 'Only the video owner can moderate X-Ray card suggestions.', 'Hanya pemilik video yang dapat memoderasi saran kartu X-Ray.'));
  }

  const now = new Date().toISOString();

  if (decision === 'reject') {
    const rejected: XRaySuggestionDoc = {
      ...existing,
      status: 'rejected',
      reviewerUid: user.id,
      reviewerNote: note?.trim() || tx(lang, 'Rejected by video owner.', 'Ditolak oleh pemilik video.'),
      reviewedAt: now,
      updatedAt: now,
    };
    await dataService.setDocument('xray_suggestions', suggestionId, rejected);
    return { suggestion: rejected };
  }

  const mergedCategory = edits?.category ?? existing.category;
  const mergedTitle = edits?.title ?? existing.title;
  const mergedDesc = edits?.description ?? existing.description;
  const mergedImg = edits?.imageUrl !== undefined ? edits.imageUrl : existing.imageUrl;
  const mergedLink = edits?.linkUrl !== undefined ? edits.linkUrl : existing.linkUrl;
  const mergedStart = edits?.startSec ?? existing.startSec;
  const mergedEnd = edits?.endSec ?? existing.endSec;
  const mergedSpoiler = edits?.isSpoiler ?? existing.isSpoiler;

  const existingCards = await getVideoXRayCards(existing.videoId, { includeUnpublished: true });
  const cardId = existing.publishedCardId || generateId('xray');
  const video = await dataService.getDocument<VideoDoc>('videos', existing.videoId);
  const validation = validateXRayCardInput(
    {
      category: mergedCategory,
      title: mergedTitle,
      description: mergedDesc,
      imageUrl: mergedImg,
      linkUrl: mergedLink,
      startSec: mergedStart,
      endSec: mergedEnd,
    },
    { videoDurationSec: video?.duration }
  );
  if (!validation.valid) {
    throw new Error(validation.errors[0]);
  }

  const publishedCard: XRayCardDoc = {
    id: cardId,
    videoId: existing.videoId,
    ownerUid: existing.videoOwnerUid,
    category: mergedCategory,
    title: mergedTitle.trim().slice(0, 80),
    description: mergedDesc.trim().slice(0, 600),
    imageUrl: sanitizeXRayUrl(mergedImg),
    linkUrl: sanitizeXRayUrl(mergedLink),
    startSec: Math.round(Number(mergedStart) * 10) / 10,
    endSec: Math.round(Number(mergedEnd) * 10) / 10,
    isSpoiler: Boolean(mergedSpoiler),
    status: 'published',
    order: existingCards.length,
    contributorUid: existing.proposerUid,
    contributorName: existing.proposerName,
    createdAt: now,
    updatedAt: now,
  };

  await dataService.setDocument('xray_cards', cardId, publishedCard);

  const approved: XRaySuggestionDoc = {
    ...existing,
    category: publishedCard.category,
    title: publishedCard.title,
    description: publishedCard.description,
    imageUrl: publishedCard.imageUrl,
    linkUrl: publishedCard.linkUrl,
    startSec: publishedCard.startSec,
    endSec: publishedCard.endSec,
    isSpoiler: publishedCard.isSpoiler,
    status: 'approved',
    reviewerUid: user.id,
    reviewerNote:
      note?.trim() ||
      (decision === 'edit_approve'
        ? tx(lang, 'Edited & approved by owner.', 'Disunting & disetujui pemilik.')
        : tx(lang, 'Approved by owner.', 'Disetujui pemilik.')),
    reviewedAt: now,
    publishedCardId: cardId,
    updatedAt: now,
  };

  await dataService.setDocument('xray_suggestions', suggestionId, approved);
  return { suggestion: approved, publishedCard };
}
