import { idbGetAll, idbPutMany } from './local/indexedDb';
import {
  ContributionRequestDoc,
  InteractiveEventDoc,
  ReleaseScheduleDoc,
  SeriesDoc,
  SeriesEpisodeDoc,
  SeriesSeasonDoc,
  TimelineReactionDoc,
} from '../types';
import { lt } from '../i18n/langHelper';
import { enSeed } from '../i18n/locales/en';

let stage11SeedPromise: Promise<void> | null = null;

const SEED_SERIES_ARTWORK: Record<string, { coverUrl: string; channelAvatar: string }> = {
  ser_azure_horizon: {
    coverUrl: './thumbnails/banner_1.jpg',
    channelAvatar: './thumbnails/avatar_ch_1.jpg',
  },
  ser_sakura_synth: {
    coverUrl: './thumbnails/banner_2.jpg',
    channelAvatar: './thumbnails/avatar_ch_2.jpg',
  },
};

const SEED_EPISODE_ARTWORK: Record<string, string> = {
  sep_az_101: './thumbnails/demo_vid_01.jpg',
  sep_az_102: './thumbnails/demo_vid_03.jpg',
  sep_az_201: './thumbnails/demo_vid_06.jpg',
  sep_sk_101: './thumbnails/demo_vid_07.jpg',
};

const SEED_SCHEDULE_ARTWORK: Record<string, string> = {
  rel_az_ep3: './thumbnails/banner_1.jpg',
  rel_sk_ep2: './thumbnails/banner_2.jpg',
  rel_az_ep4: './thumbnails/demo_vid_06.jpg',
};

export async function ensureStage11SeedReady(): Promise<void> {
  if (stage11SeedPromise) return stage11SeedPromise;

  const run = (async () => {
    const existingSeries = await idbGetAll<SeriesDoc>('series').catch(() => []);
    if (existingSeries.length > 0) {
      const staleSeries = existingSeries.filter(
        (s) =>
          SEED_SERIES_ARTWORK[s.id] &&
          (s.coverUrl === './KuroCon.png' || s.channelAvatar === './KuroCon.png')
      );
      if (staleSeries.length > 0) {
        const updatedSeries = staleSeries.map((s) => ({
          ...s,
          coverUrl:
            s.coverUrl === './KuroCon.png'
              ? SEED_SERIES_ARTWORK[s.id].coverUrl
              : s.coverUrl,
          channelAvatar:
            s.channelAvatar === './KuroCon.png'
              ? SEED_SERIES_ARTWORK[s.id].channelAvatar
              : s.channelAvatar,
        }));
        await idbPutMany('series', updatedSeries).catch(() => {});
      }

      const [existingEps, existingScheds] = await Promise.all([
        idbGetAll<SeriesEpisodeDoc>('series_episodes').catch(() => []),
        idbGetAll<ReleaseScheduleDoc>('release_schedule').catch(() => []),
      ]);
      const staleEps = existingEps
        .filter((e) => SEED_EPISODE_ARTWORK[e.id] && e.coverUrl === './KuroCon.png')
        .map((e) => ({ ...e, coverUrl: SEED_EPISODE_ARTWORK[e.id] }));
      const staleScheds = existingScheds
        .filter((r) => SEED_SCHEDULE_ARTWORK[r.id] && r.coverUrl === './KuroCon.png')
        .map((r) => ({ ...r, coverUrl: SEED_SCHEDULE_ARTWORK[r.id] }));

      await Promise.all([
        staleEps.length > 0 ? idbPutMany('series_episodes', staleEps).catch(() => {}) : Promise.resolve(),
        staleScheds.length > 0 ? idbPutMany('release_schedule', staleScheds).catch(() => {}) : Promise.resolve(),
      ]);
      return;
    }

    const now = new Date();
    const nowIso = now.toISOString();
    const todayScheduleUtc = new Date(
      Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), 12, 30, 0)
    ).toISOString();
    const plus2dUtc = new Date(now.getTime() + 2 * 86400_000).toISOString();
    const plus4dUtc = new Date(now.getTime() + 4 * 86400_000).toISOString();

    const seedSeries: SeriesDoc[] = [
      {
        id: 'ser_azure_horizon',
        ownerUid: 'usr_creator',
        channelId: 'ch_hoshino',
        channelName: 'Hoshino Atelier Studio',
        channelHandle: '@hoshino.atelier',
        channelAvatar: './thumbnails/avatar_ch_1.jpg',
        title: 'Chronicles of Deep Azure',
        synopsis: lt(
          enSeed.stage11Seed.serAzureSynopsis,
          'Ekspedisi penjelajah lautan cyberpunk menembus reruntuhan menara samudra untuk memulihkan fragmen memori dunia.'
        ),
        coverUrl: './thumbnails/banner_1.jpg',
        tags: ['anime', 'sci-fi', 'cyberpunk', 'action'],
        zone: 'anime',
        status: 'ongoing',
        releaseDayOfWeek: now.getDay(),
        releaseTimeUtc: '12:30',
        followersCount: 18,
        ratingAvg: 9.2,
        ratingCount: 2,
        isDemo: true,
        createdAt: nowIso,
        updatedAt: nowIso,
      },
      {
        id: 'ser_sakura_synth',
        ownerUid: 'usr_creator',
        channelId: 'ch_hoshino',
        channelName: 'Hoshino Atelier Studio',
        channelHandle: '@hoshino.atelier',
        channelAvatar: './thumbnails/avatar_ch_2.jpg',
        title: 'Sakura Synth Horizon',
        synopsis: lt(
          enSeed.stage11Seed.serSakuraSynopsis,
          'Serial anime musikal tentang duo produser musik sintetis yang memadukan melodi tradisional dan elektronika modern.'
        ),
        coverUrl: './thumbnails/banner_2.jpg',
        tags: ['music', 'anime', 'slice-of-life', 'synth'],
        zone: 'music',
        status: 'ongoing',
        releaseDayOfWeek: (now.getDay() + 2) % 7,
        releaseTimeUtc: '14:00',
        followersCount: 11,
        ratingAvg: 8.8,
        ratingCount: 1,
        isDemo: true,
        createdAt: nowIso,
        updatedAt: nowIso,
      },
    ];

    const seedSeasons: SeriesSeasonDoc[] = [
      {
        id: 'ssn_azure_1',
        seriesId: 'ser_azure_horizon',
        ownerUid: 'usr_creator',
        seasonNumber: 1,
        title: 'Season 1: Trench Awakening',
        synopsis: lt(enSeed.stage11Seed.ssnAzure1Synopsis, 'Awal perjalanan menuruni zona kedalaman pertama.'),
        releaseYear: 2026,
        order: 1,
        createdAt: nowIso,
        updatedAt: nowIso,
      },
      {
        id: 'ssn_azure_2',
        seriesId: 'ser_azure_horizon',
        ownerUid: 'usr_creator',
        seasonNumber: 2,
        title: 'Season 2: Resonance Core',
        synopsis: lt(enSeed.stage11Seed.ssnAzure2Synopsis, 'Konfrontasi inti menara di kedalaman 8.000 meter.'),
        releaseYear: 2026,
        order: 2,
        createdAt: nowIso,
        updatedAt: nowIso,
      },
      {
        id: 'ssn_sakura_1',
        seriesId: 'ser_sakura_synth',
        ownerUid: 'usr_creator',
        seasonNumber: 1,
        title: 'Season 1: Spring Overture',
        releaseYear: 2026,
        order: 1,
        createdAt: nowIso,
        updatedAt: nowIso,
      },
    ];

    const seedEpisodes: SeriesEpisodeDoc[] = [
      {
        id: 'sep_az_101',
        seriesId: 'ser_azure_horizon',
        seasonId: 'ssn_azure_1',
        ownerUid: 'usr_creator',
        episodeNumber: 1,
        title: lt(enSeed.stage11Seed.epAz101Title, 'Gerbang Samudra Biru'),
        coverUrl: './thumbnails/demo_vid_01.jpg',
        synopsis: lt(enSeed.stage11Seed.epAz101Synopsis, 'Kuro membuka segel menara laut pertama dan menemukan sinyal suara misterius.'),
        releaseDate: nowIso,
        videoId: 'demo_vid_01',
        durationSec: 635,
        order: 1,
        createdAt: nowIso,
        updatedAt: nowIso,
      },
      {
        id: 'sep_az_102',
        seriesId: 'ser_azure_horizon',
        seasonId: 'ssn_azure_1',
        ownerUid: 'usr_creator',
        episodeNumber: 2,
        title: lt(enSeed.stage11Seed.epAz102Title, 'Gema di Koridor Kaca'),
        coverUrl: './thumbnails/demo_vid_03.jpg',
        synopsis: lt(enSeed.stage11Seed.epAz102Synopsis, 'Pertemuan pertama dengan penjaga koridor bawah laut.'),
        releaseDate: nowIso,
        videoId: 'demo_vid_03',
        durationSec: 888,
        order: 2,
        createdAt: nowIso,
        updatedAt: nowIso,
      },
      {
        id: 'sep_az_201',
        seriesId: 'ser_azure_horizon',
        seasonId: 'ssn_azure_2',
        ownerUid: 'usr_creator',
        episodeNumber: 1,
        title: lt(enSeed.stage11Seed.epAz201Title, 'Kebangkitan Reaktor Neon'),
        coverUrl: './thumbnails/demo_vid_06.jpg',
        synopsis: lt(enSeed.stage11Seed.epAz201Synopsis, 'Memasuki musim kedua dengan sistem navigasi baru dan tantangan ganda.'),
        releaseDate: plus2dUtc,
        videoId: 'demo_vid_06',
        durationSec: 520,
        order: 1,
        createdAt: nowIso,
        updatedAt: nowIso,
      },
      {
        id: 'sep_sk_101',
        seriesId: 'ser_sakura_synth',
        seasonId: 'ssn_sakura_1',
        ownerUid: 'usr_creator',
        episodeNumber: 1,
        title: lt(enSeed.stage11Seed.epSk101Title, 'Nada Pertama di Shibuya'),
        coverUrl: './thumbnails/demo_vid_07.jpg',
        synopsis: lt(enSeed.stage11Seed.epSk101Synopsis, 'Penampilan perdana panggung atap saat senja.'),
        releaseDate: plus4dUtc,
        videoId: 'demo_vid_07',
        durationSec: 464,
        order: 1,
        createdAt: nowIso,
        updatedAt: nowIso,
      },
    ];

    const seedSchedules: ReleaseScheduleDoc[] = [
      {
        id: 'rel_az_ep3',
        seriesId: 'ser_azure_horizon',
        seasonId: 'ssn_azure_2',
        ownerUid: 'usr_creator',
        seriesTitle: 'Chronicles of Deep Azure',
        episodeNumber: 2,
        episodeTitle: lt(enSeed.stage11Seed.relAzEp3Title, 'Simfoni Arus Dalam'),
        coverUrl: './thumbnails/banner_1.jpg',
        zone: 'anime',
        releaseAtIso: todayScheduleUtc,
        videoId: 'demo_vid_01',
        createdAt: nowIso,
        updatedAt: nowIso,
      },
      {
        id: 'rel_sk_ep2',
        seriesId: 'ser_sakura_synth',
        seasonId: 'ssn_sakura_1',
        ownerUid: 'usr_creator',
        seriesTitle: 'Sakura Synth Horizon',
        episodeNumber: 2,
        episodeTitle: lt(enSeed.stage11Seed.relSkEp2Title, 'Resonansi Malam Musim Semi'),
        coverUrl: './thumbnails/banner_2.jpg',
        zone: 'music',
        releaseAtIso: plus2dUtc,
        videoId: 'demo_vid_07',
        createdAt: nowIso,
        updatedAt: nowIso,
      },
      {
        id: 'rel_az_ep4',
        seriesId: 'ser_azure_horizon',
        seasonId: 'ssn_azure_2',
        ownerUid: 'usr_creator',
        seriesTitle: 'Chronicles of Deep Azure',
        episodeNumber: 3,
        episodeTitle: lt(enSeed.stage11Seed.relAzEp4Title, 'Cahaya di Ujung Palung'),
        coverUrl: './thumbnails/demo_vid_06.jpg',
        zone: 'anime',
        releaseAtIso: plus4dUtc,
        createdAt: nowIso,
        updatedAt: nowIso,
      },
    ];

    const seedRequests: ContributionRequestDoc[] = [
      {
        id: 'creq_seed_ja_sub',
        videoId: 'demo_vid_01',
        videoTitle: 'Cyberpunk Animation Showcase',
        type: 'subtitle',
        language: 'ja',
        requesterUid: 'usr_creator',
        requesterName: 'Hoshino Atelier Studio',
        note: lt(enSeed.stage11Seed.reqJaNote, 'Dibutuhkan subtitle Bahasa Jepang lengkap dengan timing dialog pembuka.'),
        upvoterUids: ['usr_creator'],
        upvotes: 1,
        status: 'open',
        createdAt: nowIso,
        updatedAt: nowIso,
      },
      {
        id: 'creq_seed_id_dub',
        videoId: 'demo_vid_03',
        videoTitle: 'Deep Ocean Lore Breakdown',
        type: 'audio',
        language: 'id',
        requesterUid: 'usr_creator',
        requesterName: 'Hoshino Atelier Studio',
        note: lt(enSeed.stage11Seed.reqIdNote, 'Dubbing Bahasa Indonesia untuk narasi lore episode 2.'),
        upvoterUids: ['usr_creator'],
        upvotes: 1,
        status: 'open',
        createdAt: nowIso,
        updatedAt: nowIso,
      },
    ];

    const seedInteractiveEvents: InteractiveEventDoc[] = [
      {
        id: 'iev_seed_decision_1',
        videoId: 'demo_vid_01',
        ownerUid: 'usr_creator',
        type: 'decision',
        timestampSec: 6,
        title: lt(enSeed.stage11Seed.ievDecisionTitle, 'Persimpangan Menara Azure'),
        prompt: lt(enSeed.stage11Seed.ievDecisionPrompt, 'Pilih jalur penyelaman untuk adegan berikutnya:'),
        countdownSec: 12,
        choices: [
          { id: 'c_koridor', label: lt(enSeed.stage11Seed.ievChoiceCorridor, 'Masuk Koridor Kaca (0:14)'), targetTimestampSec: 14 },
          { id: 'c_reaktor', label: lt(enSeed.stage11Seed.ievChoiceReactor, 'Selami Reaktor Neon (0:02)'), targetTimestampSec: 2 },
        ],
        createdAt: nowIso,
        updatedAt: nowIso,
      },
      {
        id: 'iev_seed_quiz_1',
        videoId: 'demo_vid_01',
        ownerUid: 'usr_creator',
        type: 'quiz',
        timestampSec: 16,
        title: lt(enSeed.stage11Seed.ievQuizTitle, 'Kuis Lore Samudra'),
        prompt: lt(enSeed.stage11Seed.ievQuizPrompt, 'Apa nama sumber energi utama di dalam Menara Deep Azure?'),
        explanation: lt(enSeed.stage11Seed.ievQuizExplanation, 'Inti Resonansi Biru menjaga stabilitas tekanan laut dalam.'),
        choices: [
          { id: 'q_a', label: lt(enSeed.stage11Seed.ievQuizChoiceA, 'Inti Resonansi Biru'), isCorrect: true },
          { id: 'q_b', label: lt(enSeed.stage11Seed.ievQuizChoiceB, 'Kristal Vulkanik Merah'), isCorrect: false },
          { id: 'q_c', label: lt(enSeed.stage11Seed.ievQuizChoiceC, 'Turbina Awan Selatan'), isCorrect: false },
        ],
        createdAt: nowIso,
        updatedAt: nowIso,
      },
    ];

    const seedReactions: TimelineReactionDoc[] = [
      { id: 'trx_seed_1', videoId: 'demo_vid_01', uid: 'usr_creator', emoji: '🔥', timeSec: 3.2, bucketSec: 0, createdAt: nowIso },
      { id: 'trx_seed_2', videoId: 'demo_vid_01', uid: 'usr_creator', emoji: '😮', timeSec: 4.5, bucketSec: 0, createdAt: nowIso },
      { id: 'trx_seed_3', videoId: 'demo_vid_01', uid: 'usr_creator', emoji: '💖', timeSec: 11.4, bucketSec: 10, createdAt: nowIso },
      { id: 'trx_seed_4', videoId: 'demo_vid_01', uid: 'usr_creator', emoji: '👏', timeSec: 12.1, bucketSec: 10, createdAt: nowIso },
    ];

    await Promise.all([
      idbPutMany('series', seedSeries),
      idbPutMany('series_seasons', seedSeasons),
      idbPutMany('series_episodes', seedEpisodes),
      idbPutMany('release_schedule', seedSchedules),
      idbPutMany('contribution_requests', seedRequests),
      idbPutMany('interactive_events', seedInteractiveEvents),
      idbPutMany('timeline_reactions', seedReactions),
    ]);
  })();

  stage11SeedPromise = run;
  try {
    await run;
  } finally {
    if (stage11SeedPromise === run) {
      stage11SeedPromise = null;
    }
  }
}
