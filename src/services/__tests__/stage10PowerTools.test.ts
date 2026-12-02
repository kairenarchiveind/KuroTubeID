/**
 * KuroTube Stage 10: Viewer Power Tools Unit & Telemetry Tests
 * Runnable via: ./node_modules/.bin/jiti src/services/__tests__/stage10PowerTools.test.ts
 */

import test from 'node:test';
import assert from 'node:assert/strict';

function installBrowserTestShims(): Map<string, Map<string, any>> {
  const stores = new Map<string, Map<string, any>>();
  const lsMap = new Map<string, string>();

  const makeReq = (executor: () => any) => {
    const req: any = { result: undefined, error: null, onsuccess: null, onerror: null };
    queueMicrotask(() => {
      try {
        req.result = executor();
        req.onsuccess?.({ target: req });
      } catch (err) {
        req.error = err;
        req.onerror?.({ target: req });
      }
    });
    return req;
  };

  const makeObjectStore = (name: string) => {
    if (!stores.has(name)) stores.set(name, new Map());
    const map = stores.get(name)!;
    return {
      get: (key: string) => makeReq(() => (map.has(key) ? structuredClone(map.get(key)) : undefined)),
      put: (val: any) =>
        makeReq(() => {
          const k = val?.id ?? val?.path;
          map.set(k, structuredClone(val));
          return k;
        }),
      delete: (key: string) =>
        makeReq(() => {
          map.delete(key);
          return undefined;
        }),
      getAll: () => makeReq(() => Array.from(map.values()).map((v) => structuredClone(v))),
      clear: () =>
        makeReq(() => {
          map.clear();
          return undefined;
        }),
      createIndex: () => ({}),
    };
  };

  const fakeDb: any = {
    objectStoreNames: { contains: (name: string) => stores.has(name) },
    createObjectStore: (name: string) => {
      if (!stores.has(name)) stores.set(name, new Map());
      return makeObjectStore(name);
    },
    transaction: (name: string) => {
      const tx: any = {
        objectStore: () => makeObjectStore(name),
        oncomplete: null,
        onerror: null,
      };
      queueMicrotask(() => tx.oncomplete?.({}));
      return tx;
    },
  };

  const fakeIndexedDb = {
    open: () => {
      const req: any = { result: fakeDb, error: null, onupgradeneeded: null, onsuccess: null, onerror: null };
      queueMicrotask(() => {
        req.onupgradeneeded?.({ target: req });
        req.onsuccess?.({ target: req });
      });
      return req;
    },
  };

  const fakeLocalStorage = {
    get length() {
      return lsMap.size;
    },
    key: (idx: number) => Array.from(lsMap.keys())[idx] ?? null,
    getItem: (k: string) => (lsMap.has(k) ? lsMap.get(k)! : null),
    setItem: (k: string, v: string) => {
      lsMap.set(k, String(v));
    },
    removeItem: (k: string) => {
      lsMap.delete(k);
    },
    clear: () => {
      lsMap.clear();
    },
  };

  (globalThis as any).localStorage = fakeLocalStorage;
  (globalThis as any).window = {
    indexedDB: fakeIndexedDb,
    localStorage: fakeLocalStorage,
    dispatchEvent: () => true,
  };
  (globalThis as any).CustomEvent = class CustomEvent<T = any> {
    type: string;
    detail?: T;
    constructor(type: string, init?: { detail?: T }) {
      this.type = type;
      this.detail = init?.detail;
    }
  };

  return stores;
}

const memStores = installBrowserTestShims();

const mdMod = await import('../../utils/markdownAndTimestamps');
const portMod = await import('../../utils/libraryPortability');
const idxMod = await import('../subtitleSearchIndex');
const powerMod = await import('../powerToolsService');
const wellbeingMod = await import('../wellbeingService');
const { authService, dataService } = await import('../index');

test('Stage 10 C: extractTimestamps, parseDescriptionChapters, and XSS-safe Markdown sanitization', () => {
  const ts = mdMod.extractTimestamps('Intro 00:15 lalu pertarungan 01:45 dan epilog 1:02:03.');
  assert.deepEqual(
    ts.map((m) => [m.raw, m.seconds]),
    [
      ['00:15', 15],
      ['01:45', 105],
      ['1:02:03', 3723],
    ]
  );

  const desc = [
    '00:00 Pembukaan Episode',
    '- [02:30] Pertarungan Pertama',
    '1:05:10 Konklusi',
  ].join('\n');
  assert.deepEqual(mdMod.parseDescriptionChapters(desc), [
    { title: 'Pembukaan Episode', startSec: 0 },
    { title: 'Pertarungan Pertama', startSec: 150 },
    { title: 'Konklusi', startSec: 3910 },
  ]);

  const xssMarkdown = [
    '# Catatan <script>alert(1)</script>',
    'Klik [bahaya](javascript:alert(2)) atau [aman](https://kurotube.app/#/watch/v1)',
    'Lompat ke 03:20 untuk adegan **penting**!',
  ].join('\n');
  const html = mdMod.renderSafeMarkdownToHtml(xssMarkdown);
  assert.equal(html.includes('<script>'), false);
  assert.equal(html.includes('javascript:'), false);
  assert.equal(html.includes('href="https://kurotube.app/#/watch/v1"'), true);
  assert.equal(html.includes('data-kuro-ts="200"'), true);
  assert.equal(html.includes('<strong>penting</strong>'), true);
});

test('Stage 10 H: OPML & JSON subscription/playlist export and import round-trip', () => {
  const subs = [
    { channelId: 'ch_1', title: 'Studio Kuro & Friends', handle: '@studiokuro' },
    { channelId: 'ch_2', title: 'Sakura Beats', handle: '@sakurabeats' },
  ];
  const opml = portMod.exportSubscriptionsToOpml(subs, 'Kuro Tester');
  assert.equal(opml.includes('<opml version="2.0">'), true);
  assert.equal(opml.includes('Studio Kuro &amp; Friends'), true);

  const parsedOpml = portMod.parseLibraryPortabilityInput(opml);
  assert.equal(parsedOpml.subscriptions.length, 2);
  assert.equal(parsedOpml.subscriptions[0].channelId, 'ch_1');
  assert.equal(parsedOpml.subscriptions[0].title, 'Studio Kuro & Friends');
  assert.equal(parsedOpml.subscriptions[1].handle, '@sakurabeats');

  const jsonBundle = portMod.buildLibraryPortabilityBundle({
    subscriptions: subs,
    playlists: [
      {
        id: 'pl_1',
        title: 'Favorit Malam',
        description: 'Daftar putar santai',
        visibility: 'unlisted',
        videoIds: ['vid_a', 'vid_b'],
      },
    ],
  });
  const parsedJson = portMod.parseLibraryPortabilityInput(JSON.stringify(jsonBundle));
  assert.equal(parsedJson.subscriptions.length, 2);
  assert.equal(parsedJson.playlists.length, 1);
  assert.deepEqual(parsedJson.playlists[0].videoIds, ['vid_a', 'vid_b']);
});

test('Stage 10 E: Subtitle inverted index tokenization, cue indexing, and ranked snippet query', () => {
  const tokens = idxMod.tokenizeSubtitleText('Pedang naga sakti dan perisai cahaya!');
  assert.deepEqual(tokens, ['pedang', 'naga', 'sakti', 'perisai', 'cahaya']);

  const indexMap = idxMod.buildInvertedIndexFromCues([
    {
      videoId: 'vid_anime_1',
      trackId: 'tr_id',
      language: 'id',
      cues: [
        { id: 'c1', startSec: 12, endSec: 16, text: 'Pedang naga sakti bersinar terang di malam bulan purnama' },
        { id: 'c2', startSec: 45, endSec: 49, text: 'Latihan jurus rahasia di pegunungan' },
      ],
    },
    {
      videoId: 'vid_anime_2',
      trackId: 'tr_en',
      language: 'id',
      cues: [
        { id: 'c3', startSec: 88, endSec: 92, text: 'Kekuatan pedang kuno telah bangkit' },
      ],
    },
  ]);

  const phraseHits = idxMod.queryInvertedSubtitleIndex(indexMap, 'pedang naga', 10);
  assert.equal(phraseHits.length, 2);
  assert.equal(phraseHits[0].videoId, 'vid_anime_1');
  assert.equal(phraseHits[0].startSec, 12);
  assert.equal(phraseHits[0].score > phraseHits[1].score, true);

  const prefixHits = idxMod.queryInvertedSubtitleIndex(indexMap, 'pegunung', 10);
  assert.equal(prefixHits.length, 1);
  assert.equal(prefixHits[0].startSec, 45);
});

test('Stage 10 A & D: validateClipBounds (5-60s) and merged Studio + Community + Description chapters', () => {
  const tooShort = powerMod.validateClipBounds(10, 13, 120);
  assert.equal(tooShort.valid, false);

  const tooLong = powerMod.validateClipBounds(5, 70, 120);
  assert.equal(tooLong.valid, false);

  const clampedOverflow = powerMod.validateClipBounds(50, 75, 58);
  assert.equal(clampedOverflow.valid, true);
  assert.equal(clampedOverflow.endSec, 58);
  assert.equal(clampedOverflow.durationSec, 8);

  const merged = powerMod.buildMergedVideoChapters({
    videoId: 'vid_x',
    description: '00:00 Deskripsi Intro\n01:00 Pertarungan Bos',
    studioChapters: [{ id: 'ch_studio_1', videoId: 'vid_x', title: 'Intro Studio', startSec: 0 }],
    approvedCommunitySuggestions: [
      {
        id: 'sug_1',
        videoId: 'vid_x',
        type: 'chapter',
        label: 'Komunitas: Momen Rahasia',
        startSec: 35,
        proposerUid: 'u1',
        proposerName: 'Penonton',
        upvoterUids: ['u1'],
        upvotes: 4,
        status: 'approved',
        createdAt: '2026-01-01T00:00:00Z',
        updatedAt: '2026-01-01T00:00:00Z',
      },
      {
        id: 'sug_pending',
        videoId: 'vid_x',
        type: 'chapter',
        label: 'Belum Disetujui',
        startSec: 90,
        proposerUid: 'u2',
        proposerName: 'Penonton 2',
        upvoterUids: ['u2'],
        upvotes: 2,
        status: 'pending',
        createdAt: '2026-01-01T00:00:00Z',
        updatedAt: '2026-01-01T00:00:00Z',
      },
    ],
  });

  assert.deepEqual(
    merged.map((c) => [c.startSec, c.title]),
    [
      [0, 'Intro Studio'],
      [35, 'Komunitas: Momen Rahasia'],
      [60, 'Pertarungan Bos'],
    ]
  );
});

test('Stage 10 G: Bedtime midnight wraparound, weekly aggregation, and non-demo telemetry without EXP double counting', async () => {
  const bedtimeSettings = {
    dailyLimitEnabled: true,
    dailyLimitMinutes: 90,
    breakReminderEnabled: true,
    breakIntervalMinutes: 45,
    bedtimeEnabled: true,
    bedtimeStartHour: 22,
    bedtimeEndHour: 6,
    bedtimeManualOverride: false,
  };
  assert.equal(wellbeingMod.isBedtimeActiveNow(bedtimeSettings, new Date('2026-05-01T23:15:00')), true);
  assert.equal(wellbeingMod.isBedtimeActiveNow(bedtimeSettings, new Date('2026-05-02T04:30:00')), true);
  assert.equal(wellbeingMod.isBedtimeActiveNow(bedtimeSettings, new Date('2026-05-02T14:00:00')), false);
  assert.equal(
    wellbeingMod.isBedtimeActiveNow(
      { ...bedtimeSettings, bedtimeEnabled: false, bedtimeManualOverride: true },
      new Date('2026-05-02T14:00:00')
    ),
    true
  );

  // Mock logged-in user and verify isDemo videos are ignored while real videos log without touching gamification
  const origGetCurrentUser = authService.getCurrentUser.bind(authService);
  (authService as any).getCurrentUser = () => ({ id: 'usr_wb_test', role: 'viewer' });

  try {
    await wellbeingMod.recordRealWatchProgress({
      video: { id: 'vid_demo_1', channelId: 'ch_demo', channelName: 'Demo Ch', zone: 'anime', isDemo: true },
      deltaSec: 120,
    });
    const afterDemoLogs = await dataService.queryDocuments<any>('wellbeing_logs', { limit: 20 });
    assert.equal(afterDemoLogs.docs.length, 0);

    await wellbeingMod.recordRealWatchProgress({
      video: { id: 'vid_real_1', channelId: 'ch_real', channelName: 'Real Ch', zone: 'music', isDemo: false },
      deltaSec: 180,
    });
    const afterRealLogs = await dataService.queryDocuments<any>('wellbeing_logs', { limit: 20 });
    assert.equal(afterRealLogs.docs.length, 1);
    assert.equal(afterRealLogs.docs[0].totalSec, 180);

    // Ensure Stage 9 EXP stores were never modified by recordRealWatchProgress
    const gamLedgers = memStores.get('gamification_ledgers');
    assert.equal(gamLedgers ? gamLedgers.size : 0, 0);

    const todayKey = wellbeingMod.getDateKey(new Date('2026-05-10T12:00:00'));
    const agg = wellbeingMod.aggregateWellbeingLogsForDays(
      [
        {
          id: `usr_wb_test_${todayKey}`,
          uid: 'usr_wb_test',
          dateKey: todayKey,
          totalSec: 600,
          byZoneSec: { music: 600 },
          byChannel: { ch_real: { channelName: 'Real Ch', sec: 600 } },
          videosCount: 1,
          watchedVideoIds: ['vid_real_1'],
          updatedAt: '2026-05-10T12:00:00Z',
        },
      ],
      7,
      new Date('2026-05-10T12:00:00')
    );
    assert.equal(agg.totalSec, 600);
    assert.equal(agg.dailyBars.length, 7);
    assert.equal(agg.topZones[0].zone, 'music');
    assert.equal(agg.topZones[0].minutes, 10);
  } finally {
    (authService as any).getCurrentUser = origGetCurrentUser;
  }
});
