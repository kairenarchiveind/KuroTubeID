import { authService, dataService } from './index';
import { idbGetAll } from './local/indexedDb';
import {
  InteractiveChoice,
  InteractiveEventDoc,
  InteractiveEventType,
  InteractivePathDoc,
  InteractiveResponseDoc,
  VideoDoc,
} from '../types';
import { lt } from '../i18n/langHelper';

export interface InteractiveEventAnalytics {
  event: InteractiveEventDoc;
  totalResponses: number;
  choiceBreakdown: Array<{
    choiceId: string;
    label: string;
    count: number;
    percent: number;
    isCorrect?: boolean;
  }>;
  quizCorrectCount: number;
  quizAccuracyPercent: number;
}

export interface CreatorInteractiveAnalyticsSummary {
  totalResponses: number;
  totalPathsStarted: number;
  totalPathsCompleted: number;
  events: InteractiveEventAnalytics[];
  topPathSequences: Array<{
    sequenceLabel: string;
    count: number;
  }>;
}

function requireVideoOwnerOrAdmin(video: VideoDoc): NonNullable<ReturnType<typeof authService.getCurrentUser>> {
  const user = authService.getCurrentUser();
  if (!user) throw new Error(lt('Please sign in first.', 'Masuk ke akun terlebih dahulu.'));
  if (user.isBanned) throw new Error(lt('Your account is currently restricted.', 'Akun sedang dibatasi.'));
  if (video.ownerUid !== user.id && user.role !== 'admin') {
    throw new Error(lt('Only the video owner or admin can manage interactive events.', 'Hanya pemilik video atau admin yang dapat mengelola event interaktif.'));
  }
  return user;
}

export async function getVideoInteractiveEvents(videoId: string): Promise<InteractiveEventDoc[]> {
  const all = await idbGetAll<InteractiveEventDoc>('interactive_events').catch(() => []);
  return all
    .filter((ev) => ev.videoId === videoId)
    .sort((a, b) => a.timestampSec - b.timestampSec);
}

export async function saveInteractiveEvent(input: {
  id?: string;
  videoId: string;
  type: InteractiveEventType;
  timestampSec: number;
  title: string;
  prompt: string;
  explanation?: string;
  countdownSec?: number;
  choices: InteractiveChoice[];
}): Promise<InteractiveEventDoc> {
  const video = await dataService.getDocument<VideoDoc>('videos', input.videoId);
  if (!video) throw new Error(lt('Video not found.', 'Video tidak ditemukan.'));
  requireVideoOwnerOrAdmin(video);

  const cleanChoices = (input.choices || [])
    .map((c, idx) => ({
      id: c.id || `ch_${idx + 1}`,
      label: (c.label || '').trim(),
      targetTimestampSec:
        typeof c.targetTimestampSec === 'number' && Number.isFinite(c.targetTimestampSec) && c.targetTimestampSec >= 0
          ? c.targetTimestampSec
          : undefined,
      targetVideoId: c.targetVideoId?.trim() || undefined,
      isCorrect: Boolean(c.isCorrect),
    }))
    .filter((c) => c.label.length > 0);

  if (!input.prompt.trim()) throw new Error(lt('Question or prompt text is required.', 'Teks pertanyaan atau prompt wajib diisi.'));
  if (cleanChoices.length < 2 || cleanChoices.length > 4) {
    throw new Error(lt('Interactive events must have between 2 and 4 choices.', 'Event interaktif harus memiliki antara 2 hingga 4 pilihan.'));
  }
  if (!Number.isFinite(input.timestampSec) || input.timestampSec < 0) {
    throw new Error(lt('Invalid event timestamp.', 'Timestamp event tidak valid.'));
  }

  const existing = input.id
    ? await dataService.getDocument<InteractiveEventDoc>('interactive_events', input.id)
    : null;
  const now = new Date().toISOString();

  const doc: InteractiveEventDoc = {
    id: existing?.id || input.id || `iev_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    videoId: video.id,
    ownerUid: video.ownerUid,
    type: input.type,
    timestampSec: Math.round(input.timestampSec * 10) / 10,
    title: input.title.trim() || input.prompt.trim().slice(0, 40),
    prompt: input.prompt.trim(),
    explanation: input.explanation?.trim() || undefined,
    countdownSec:
      input.type === 'decision' && typeof input.countdownSec === 'number' && input.countdownSec > 0
        ? Math.min(60, Math.max(3, Math.round(input.countdownSec)))
        : undefined,
    choices: cleanChoices,
    createdAt: existing?.createdAt || now,
    updatedAt: now,
  };

  await dataService.setDocument('interactive_events', doc.id, doc);
  return doc;
}

export async function deleteInteractiveEvent(eventId: string): Promise<void> {
  const existing = await dataService.getDocument<InteractiveEventDoc>('interactive_events', eventId);
  if (!existing) return;
  const video = await dataService.getDocument<VideoDoc>('videos', existing.videoId);
  if (video) {
    requireVideoOwnerOrAdmin(video);
  }
  await dataService.deleteDocument('interactive_events', eventId);
}

export async function submitInteractiveResponse(input: {
  videoId: string;
  eventId: string;
  choiceId: string;
  markVideoCompleted?: boolean;
}): Promise<{
  response: InteractiveResponseDoc;
  path: InteractivePathDoc;
  event: InteractiveEventDoc;
  selectedChoice: InteractiveChoice;
}> {
  const user = authService.getCurrentUser();
  if (!user) throw new Error(lt('Sign in to choose a branch or interactive quiz.', 'Masuk ke akun untuk memilih cabang atau kuis interaktif.'));
  if (user.isBanned) throw new Error(lt('Your account is currently restricted.', 'Akun sedang dibatasi.'));

  const event = await dataService.getDocument<InteractiveEventDoc>('interactive_events', input.eventId);
  if (!event || event.videoId !== input.videoId) {
    throw new Error(lt('Interactive event not found for this video.', 'Event interaktif tidak ditemukan untuk video ini.'));
  }

  const selectedChoice = event.choices.find((c) => c.id === input.choiceId);
  if (!selectedChoice) {
    throw new Error(lt('Invalid choice.', 'Pilihan tidak valid.'));
  }

  const now = new Date().toISOString();
  const respId = `${user.id}_${event.id}`;
  const response: InteractiveResponseDoc = {
    id: respId,
    uid: user.id,
    videoId: input.videoId,
    eventId: event.id,
    eventType: event.type,
    choiceId: selectedChoice.id,
    createdAt: now,
  };
  await dataService.setDocument('interactive_responses', respId, response);

  const pathId = `${user.id}_${input.videoId}`;
  const existingPath = await dataService.getDocument<InteractivePathDoc>('interactive_paths', pathId).catch(() => null);
  const existingSteps = existingPath?.steps || [];
  const filtered = existingSteps.filter((s) => s.eventId !== event.id);
  const nextSteps = [
    ...filtered,
    {
      eventId: event.id,
      eventTitle: event.title,
      choiceId: selectedChoice.id,
      choiceLabel: selectedChoice.label,
      timestampSec: event.timestampSec,
      chosenAt: now,
    },
  ].sort((a, b) => a.timestampSec - b.timestampSec);

  const pathDoc: InteractivePathDoc = {
    id: pathId,
    uid: user.id,
    videoId: input.videoId,
    steps: nextSteps,
    completed: Boolean(input.markVideoCompleted || existingPath?.completed),
    updatedAt: now,
  };
  await dataService.setDocument('interactive_paths', pathId, pathDoc);

  return { response, path: pathDoc, event, selectedChoice };
}

export async function getUserInteractivePath(videoId: string, uid?: string): Promise<InteractivePathDoc | null> {
  const targetUid = uid || authService.getCurrentUser()?.id;
  if (!targetUid) return null;
  return dataService.getDocument<InteractivePathDoc>('interactive_paths', `${targetUid}_${videoId}`);
}

export async function getUserInteractiveResponsesForVideo(
  videoId: string,
  uid?: string
): Promise<Record<string, InteractiveResponseDoc>> {
  const targetUid = uid || authService.getCurrentUser()?.id;
  if (!targetUid) return {};
  const all = await idbGetAll<InteractiveResponseDoc>('interactive_responses').catch(() => []);
  const map: Record<string, InteractiveResponseDoc> = {};
  for (const r of all) {
    if (r.uid === targetUid && r.videoId === videoId) {
      map[r.eventId] = r;
    }
  }
  return map;
}

export async function markInteractivePathCompleted(videoId: string): Promise<InteractivePathDoc | null> {
  const user = authService.getCurrentUser();
  if (!user) return null;
  const pathId = `${user.id}_${videoId}`;
  const existing = await dataService.getDocument<InteractivePathDoc>('interactive_paths', pathId);
  if (!existing) return null;
  const updated: InteractivePathDoc = {
    ...existing,
    completed: true,
    updatedAt: new Date().toISOString(),
  };
  await dataService.setDocument('interactive_paths', pathId, updated);
  return updated;
}

export async function restartInteractivePathFromStep(
  videoId: string,
  eventId: string
): Promise<{ path: InteractivePathDoc | null; rewindSec: number }> {
  const user = authService.getCurrentUser();
  if (!user) return { path: null, rewindSec: 0 };

  const events = await getVideoInteractiveEvents(videoId);
  const targetEv = events.find((e) => e.id === eventId);
  const rewindSec = targetEv ? Math.max(0, targetEv.timestampSec - 0.5) : 0;

  const pathId = `${user.id}_${videoId}`;
  const existing = await dataService.getDocument<InteractivePathDoc>('interactive_paths', pathId);
  if (!existing) return { path: null, rewindSec };

  const trimmedSteps = existing.steps.filter((s) => !targetEv || s.timestampSec < targetEv.timestampSec);
  const nextPath: InteractivePathDoc = {
    ...existing,
    steps: trimmedSteps,
    completed: false,
    updatedAt: new Date().toISOString(),
  };
  await dataService.setDocument('interactive_paths', pathId, nextPath);

  return { path: nextPath, rewindSec };
}

export async function getCreatorInteractiveAnalytics(
  ownerUid: string,
  videoIdFilter?: string
): Promise<CreatorInteractiveAnalyticsSummary> {
  const [videosAll, eventsAll, responsesAll, pathsAll] = await Promise.all([
    idbGetAll<VideoDoc>('videos').catch(() => []),
    idbGetAll<InteractiveEventDoc>('interactive_events').catch(() => []),
    idbGetAll<InteractiveResponseDoc>('interactive_responses').catch(() => []),
    idbGetAll<InteractivePathDoc>('interactive_paths').catch(() => []),
  ]);

  const ownerVideoIds = new Set(
    videosAll
      .filter((v) => v.ownerUid === ownerUid && (!videoIdFilter || v.id === videoIdFilter))
      .map((v) => v.id)
  );

  const scopedEvents = eventsAll
    .filter((ev) => ownerVideoIds.has(ev.videoId))
    .sort((a, b) => a.timestampSec - b.timestampSec);
  const scopedResponses = responsesAll.filter((r) => ownerVideoIds.has(r.videoId));
  const scopedPaths = pathsAll.filter((p) => ownerVideoIds.has(p.videoId));

  const eventAnalytics: InteractiveEventAnalytics[] = scopedEvents.map((ev) => {
    const evResponses = scopedResponses.filter((r) => r.eventId === ev.id);
    const total = evResponses.length;
    const choiceBreakdown = ev.choices.map((c) => {
      const count = evResponses.filter((r) => r.choiceId === c.id).length;
      const percent = total > 0 ? Math.round((count / total) * 100) : 0;
      return {
        choiceId: c.id,
        label: c.label,
        count,
        percent,
        isCorrect: c.isCorrect,
      };
    });
    const correctIds = new Set(ev.choices.filter((c) => c.isCorrect).map((c) => c.id));
    const quizCorrectCount =
      ev.type === 'quiz' ? evResponses.filter((r) => correctIds.has(r.choiceId)).length : 0;
    const quizAccuracyPercent =
      ev.type === 'quiz' && total > 0 ? Math.round((quizCorrectCount / total) * 100) : 0;

    return {
      event: ev,
      totalResponses: total,
      choiceBreakdown,
      quizCorrectCount,
      quizAccuracyPercent,
    };
  });

  const seqCounts = new Map<string, number>();
  for (const p of scopedPaths) {
    if (!p.steps || p.steps.length === 0) continue;
    const label = p.steps.map((s) => `${s.eventTitle}: ${s.choiceLabel}`).join(' -> ');
    seqCounts.set(label, (seqCounts.get(label) || 0) + 1);
  }

  const topPathSequences = Array.from(seqCounts.entries())
    .map(([sequenceLabel, count]) => ({ sequenceLabel, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 8);

  return {
    totalResponses: scopedResponses.length,
    totalPathsStarted: scopedPaths.length,
    totalPathsCompleted: scopedPaths.filter((p) => p.completed).length,
    events: eventAnalytics,
    topPathSequences,
  };
}
