import { authService, dataService } from './index';
import { lt } from '../i18n/langHelper';
import { generateId } from './local/crypto';
import { idbGetAll } from './local/indexedDb';
import {
  Language,
  Sm2QualityRating,
  StudyCardDoc,
  StudyReviewLogEntry,
  VocabularyEntryDoc,
} from '../types';

export function normalizeVocabWord(word: string): string {
  return (word || '').trim().toLowerCase().replace(/\s+/g, ' ');
}

export async function listVocabularyEntries(uid?: string): Promise<VocabularyEntryDoc[]> {
  const targetUid = uid || authService.getCurrentUser()?.id;
  if (!targetUid) return [];
  const all = await idbGetAll<VocabularyEntryDoc>('vocabulary_entries').catch(() => []);
  return all
    .filter((v) => v.uid === targetUid)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export async function listStudyCards(uid?: string): Promise<StudyCardDoc[]> {
  const targetUid = uid || authService.getCurrentUser()?.id;
  if (!targetUid) return [];
  const all = await idbGetAll<StudyCardDoc>('study_cards').catch(() => []);
  return all
    .filter((c) => c.uid === targetUid)
    .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime());
}

/**
 * Captures a vocabulary word/phrase from subtitles/transcripts and links or updates
 * a single canonical SM-2 study card without creating duplicates.
 */
export async function captureVocabularyEntry(input: {
  word: string;
  meaning?: string;
  reading?: string;
  contextLine: string;
  language: string;
  videoId: string;
  videoTitle: string;
  timestampSec: number;
  lineStartSec?: number;
  lineEndSec?: number;
  tags?: string[];
  uiLanguage?: Language;
}): Promise<{
  entry: VocabularyEntryDoc;
  card: StudyCardDoc;
  deduplicated: boolean;
}> {
  const user = authService.getCurrentUser();
  if (!user || user.isBanned) {
    throw new Error(
      lt(
        'Sign in with an active account to save Study Mode vocabulary.',
        'Masuk akun aktif untuk menyimpan kosakata Study Mode.',
        input.uiLanguage
      )
    );
  }

  const cleanWord = input.word.trim().slice(0, 120);
  if (!cleanWord) {
    throw new Error(
      lt('Word or phrase cannot be empty.', 'Kata atau frasa tidak boleh kosong.', input.uiLanguage)
    );
  }
  const normalizedWord = normalizeVocabWord(cleanWord);
  const cleanLang = (input.language || 'id').toLowerCase();
  const cleanTs = Math.max(0, Math.round((Number(input.timestampSec) || 0) * 10) / 10);

  const [existingEntries, existingCards] = await Promise.all([
    listVocabularyEntries(user.id),
    listStudyCards(user.id),
  ]);

  const duplicate = existingEntries.find(
    (e) =>
      e.normalizedWord === normalizedWord &&
      e.language.toLowerCase() === cleanLang
  );

  const now = new Date().toISOString();

  if (duplicate) {
    const updatedEntry: VocabularyEntryDoc = {
      ...duplicate,
      word: cleanWord,
      reading: input.reading?.trim() || duplicate.reading,
      meaning: input.meaning?.trim() || duplicate.meaning,
      contextLine: input.contextLine.trim() || duplicate.contextLine,
      videoId: input.videoId,
      videoTitle: input.videoTitle,
      timestampSec: cleanTs,
      lineStartSec: input.lineStartSec ?? duplicate.lineStartSec,
      lineEndSec: input.lineEndSec ?? duplicate.lineEndSec,
      tags: input.tags
        ? Array.from(new Set([...(duplicate.tags || []), ...input.tags])).slice(0, 10)
        : duplicate.tags,
      updatedAt: now,
    };
    await dataService.setDocument('vocabulary_entries', duplicate.id, updatedEntry);

    let card = existingCards.find((c) => c.vocabularyId === duplicate.id);
    if (!card) {
      card = {
        id: `sm2_${duplicate.id}`,
        uid: user.id,
        vocabularyId: duplicate.id,
        repetitions: 0,
        intervalDays: 0,
        easeFactor: 2.5,
        dueDate: now,
        reviewHistory: [],
        createdAt: now,
        updatedAt: now,
      };
      await dataService.setDocument('study_cards', card.id, card);
    }

    return { entry: updatedEntry, card, deduplicated: true };
  }

  const vocabId = generateId('vocab');
  const entry: VocabularyEntryDoc = {
    id: vocabId,
    uid: user.id,
    word: cleanWord,
    normalizedWord,
    reading: input.reading?.trim() || undefined,
    meaning: (input.meaning || '').trim(),
    contextLine: input.contextLine.trim().slice(0, 300),
    language: cleanLang,
    videoId: input.videoId,
    videoTitle: input.videoTitle.slice(0, 120),
    timestampSec: cleanTs,
    lineStartSec: input.lineStartSec,
    lineEndSec: input.lineEndSec,
    tags: (input.tags || []).map((t) => t.trim()).filter(Boolean).slice(0, 10),
    createdAt: now,
    updatedAt: now,
  };

  const cardId = `sm2_${vocabId}`;
  const card: StudyCardDoc = {
    id: cardId,
    uid: user.id,
    vocabularyId: vocabId,
    repetitions: 0,
    intervalDays: 0,
    easeFactor: 2.5,
    dueDate: now,
    reviewHistory: [],
    createdAt: now,
    updatedAt: now,
  };

  await dataService.setDocument('vocabulary_entries', vocabId, entry);
  await dataService.setDocument('study_cards', cardId, card);

  return { entry, card, deduplicated: false };
}

export async function updateVocabularyEntry(
  vocabId: string,
  patch: Partial<Pick<VocabularyEntryDoc, 'word' | 'reading' | 'meaning' | 'contextLine' | 'tags'>>,
  uiLanguage?: Language
): Promise<VocabularyEntryDoc> {
  const user = authService.getCurrentUser();
  if (!user || user.isBanned) {
    throw new Error(lt('Authentication required.', 'Autentikasi diperlukan.', uiLanguage));
  }
  const existing = await dataService.getDocument<VocabularyEntryDoc>('vocabulary_entries', vocabId);
  if (!existing || existing.uid !== user.id) {
    throw new Error(lt('Vocabulary entry not found.', 'Kosakata tidak ditemukan.', uiLanguage));
  }
  const cleanWord = patch.word !== undefined ? patch.word.trim() : existing.word;
  if (!cleanWord) {
    throw new Error(
      lt('Word or phrase cannot be empty.', 'Kata atau frasa tidak boleh kosong.', uiLanguage)
    );
  }
  const next: VocabularyEntryDoc = {
    ...existing,
    word: cleanWord.slice(0, 120),
    normalizedWord: normalizeVocabWord(cleanWord),
    reading: patch.reading !== undefined ? patch.reading.trim() || undefined : existing.reading,
    meaning: patch.meaning !== undefined ? patch.meaning.trim() : existing.meaning,
    contextLine:
      patch.contextLine !== undefined
        ? patch.contextLine.trim().slice(0, 300)
        : existing.contextLine,
    tags: patch.tags !== undefined ? patch.tags.slice(0, 10) : existing.tags,
    updatedAt: new Date().toISOString(),
  };
  await dataService.setDocument('vocabulary_entries', vocabId, next);
  return next;
}

export async function deleteVocabularyEntry(vocabId: string, uiLanguage?: Language): Promise<void> {
  const user = authService.getCurrentUser();
  if (!user) {
    throw new Error(lt('Authentication required.', 'Autentikasi diperlukan.', uiLanguage));
  }
  await dataService.deleteDocument('vocabulary_entries', vocabId);
  const cards = await listStudyCards(user.id);
  for (const c of cards.filter((item) => item.vocabularyId === vocabId)) {
    await dataService.deleteDocument('study_cards', c.id);
  }
}

/**
 * Pure deterministic SM-2 spaced repetition state transition.
 * Zero AI, zero randomness.
 * Quality scale 0..5:
 *   0 = Complete blackout (Again)
 *   2 = Incorrect / very hard (Hard/Again)
 *   3 = Correct with effort (Hard)
 *   4 = Correct after hesitation (Good)
 *   5 = Perfect recall (Easy)
 */
export function calculateSm2NextState(
  card: Pick<StudyCardDoc, 'repetitions' | 'intervalDays' | 'easeFactor' | 'reviewHistory'>,
  quality: Sm2QualityRating,
  nowMs = Date.now()
): {
  repetitions: number;
  intervalDays: number;
  easeFactor: number;
  dueDate: string;
  lastReviewedAt: string;
  reviewHistory: StudyReviewLogEntry[];
} {
  const q = Math.max(0, Math.min(5, Math.round(quality))) as Sm2QualityRating;
  const prevEf = Math.max(1.3, Number(card.easeFactor) || 2.5);
  const prevRep = Math.max(0, Math.floor(Number(card.repetitions) || 0));
  const prevInterval = Math.max(0, Math.floor(Number(card.intervalDays) || 0));

  let repetitions: number;
  let intervalDays: number;

  if (q < 3) {
    repetitions = 0;
    intervalDays = 1;
  } else {
    repetitions = prevRep + 1;
    if (repetitions === 1) {
      intervalDays = 1;
    } else if (repetitions === 2) {
      intervalDays = 6;
    } else {
      intervalDays = Math.max(1, Math.round(prevInterval * prevEf));
    }
  }

  const efDelta = 0.1 - (5 - q) * (0.08 + (5 - q) * 0.02);
  const easeFactor = Math.round(Math.max(1.3, prevEf + efDelta) * 100) / 100;

  const reviewedIso = new Date(nowMs).toISOString();
  const dueMs = nowMs + intervalDays * 24 * 60 * 60 * 1000;
  const dueDate = new Date(dueMs).toISOString();

  const entry: StudyReviewLogEntry = {
    reviewedAt: reviewedIso,
    quality: q,
    intervalDays,
    easeFactor,
  };

  return {
    repetitions,
    intervalDays,
    easeFactor,
    dueDate,
    lastReviewedAt: reviewedIso,
    reviewHistory: [...(card.reviewHistory || []), entry].slice(-50),
  };
}

export async function reviewStudyCard(
  cardId: string,
  quality: Sm2QualityRating,
  nowMs = Date.now(),
  uiLanguage?: Language
): Promise<StudyCardDoc> {
  const user = authService.getCurrentUser();
  if (!user || user.isBanned) {
    throw new Error(lt('Authentication required.', 'Autentikasi diperlukan.', uiLanguage));
  }
  const existing = await dataService.getDocument<StudyCardDoc>('study_cards', cardId);
  if (!existing || existing.uid !== user.id) {
    throw new Error(lt('Study card not found.', 'Kartu belajar tidak ditemukan.', uiLanguage));
  }

  const nextSm2 = calculateSm2NextState(existing, quality, nowMs);
  const updated: StudyCardDoc = {
    ...existing,
    ...nextSm2,
    updatedAt: new Date(nowMs).toISOString(),
  };

  await dataService.setDocument('study_cards', cardId, updated);
  return updated;
}

export interface StudyDashboardStats {
  totalCards: number;
  dueNow: number;
  overdueCount: number;
  reviewedToday: number;
  learningCount: number;
  masteredCount: number;
}

export function computeStudyStats(
  cards: StudyCardDoc[],
  nowMs = Date.now()
): StudyDashboardStats {
  const todayKey = new Date(nowMs).toISOString().slice(0, 10);
  let dueNow = 0;
  let overdueCount = 0;
  let reviewedToday = 0;
  let learningCount = 0;
  let masteredCount = 0;

  for (const card of cards) {
    const dueMs = Date.parse(card.dueDate);
    if (!Number.isFinite(dueMs) || dueMs <= nowMs) {
      dueNow++;
      if (Number.isFinite(dueMs) && nowMs - dueMs > 24 * 60 * 60 * 1000) {
        overdueCount++;
      }
    }
    if ((card.reviewHistory || []).some((r) => r.reviewedAt.slice(0, 10) === todayKey)) {
      reviewedToday++;
    }
    if (card.repetitions >= 3 && card.intervalDays >= 14) {
      masteredCount++;
    } else {
      learningCount++;
    }
  }

  return {
    totalCards: cards.length,
    dueNow,
    overdueCount,
    reviewedToday,
    learningCount,
    masteredCount,
  };
}

export function getDueStudyCards(
  cards: StudyCardDoc[],
  entries: VocabularyEntryDoc[],
  nowMs = Date.now()
): { card: StudyCardDoc; entry: VocabularyEntryDoc }[] {
  const entryById = new Map(entries.map((e) => [e.id, e]));
  return cards
    .filter((card) => {
      const dueMs = Date.parse(card.dueDate);
      return (!Number.isFinite(dueMs) || dueMs <= nowMs) && entryById.has(card.vocabularyId);
    })
    .sort((a, b) => Date.parse(a.dueDate) - Date.parse(b.dueDate))
    .map((card) => ({ card, entry: entryById.get(card.vocabularyId)! }));
}

// =========================================================================
// RFC-4180 Anki-Compatible CSV Export
// =========================================================================

export function escapeCsvCell(value: string | number | undefined | null): string {
  const raw = value === undefined || value === null ? '' : String(value);
  const needsQuote = /[",\n\r]/.test(raw);
  const escaped = raw.replace(/"/g, '""');
  return needsQuote ? `"${escaped}"` : escaped;
}

export function formatStudyTimestamp(sec: number): string {
  const safe = Math.max(0, Math.floor(Number(sec) || 0));
  const h = Math.floor(safe / 3600);
  const m = Math.floor((safe % 3600) / 60);
  const s = safe % 60;
  if (h > 0) {
    return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }
  return `${m}:${String(s).padStart(2, '0')}`;
}

export function buildAnkiCsvContent(
  entries: VocabularyEntryDoc[],
  cards: StudyCardDoc[]
): string {
  const cardByVocabId = new Map(cards.map((c) => [c.vocabularyId, c]));
  const header = [
    'Front',
    'Back',
    'Reading',
    'Context',
    'VideoTitle',
    'Timestamp',
    'SourceRoute',
    'Language',
    'Tags',
    'Repetitions',
    'IntervalDays',
    'EaseFactor',
    'DueDate',
  ];

  const rows = [header.join(',')];
  for (const entry of entries) {
    const card = cardByVocabId.get(entry.id);
    const backValue = entry.meaning || entry.contextLine;
    const sourceRoute = `/watch/${entry.videoId}?t=${Math.floor(entry.timestampSec)}`;
    const tagStr = [entry.language, ...(entry.tags || [])].filter(Boolean).join(' ');
    const cols = [
      entry.word,
      backValue,
      entry.reading || '',
      entry.contextLine,
      entry.videoTitle,
      formatStudyTimestamp(entry.timestampSec),
      sourceRoute,
      entry.language,
      tagStr,
      card?.repetitions ?? 0,
      card?.intervalDays ?? 0,
      card?.easeFactor ?? 2.5,
      card?.dueDate ?? '',
    ];
    rows.push(cols.map(escapeCsvCell).join(','));
  }

  return '\uFEFF' + rows.join('\r\n');
}

export function downloadAnkiCsv(csvContent: string, filename?: string): void {
  if (typeof document === 'undefined' || typeof URL === 'undefined') return;
  const datePart = new Date().toISOString().slice(0, 10);
  const cleanName = filename || `kurotube_study_anki_${datePart}.csv`;
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = cleanName;
  anchor.style.display = 'none';
  document.body.appendChild(anchor);
  anchor.click();
  setTimeout(() => {
    URL.revokeObjectURL(url);
    anchor.remove();
  }, 500);
}
