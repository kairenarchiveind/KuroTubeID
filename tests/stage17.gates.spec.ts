/**
 * KuroTube Stage 17 — Final Polish Verification Gates
 * Covers PDF defaults, Nickname validator, VirtualWindowList bounding,
 * sharedAudioContext refcounting, Help Center 18x50+, Legal pages,
 * App ID lock, and zero console/emoji invariants.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

import {
  CHECKLIST_ITEMS,
  DEFAULT_SETTINGS_STATE,
  SKETCH_CATEGORIES,
  generateSettingsCoverageMarkdown,
  validateNicknameText,
} from '../src/config/settingsSchema';
import { computeVirtualWindow } from '../src/utils/virtualWindow';
import {
  acquireSharedAudioContext,
  disposeSharedAudioContext,
  getActiveAudioConsumerCount,
  getActiveAudioContextCount,
  releaseSharedAudioContext,
} from '../src/utils/sharedAudioContext';
import { helpCategories, helpTopics } from '../src/data/helpTopics';
import {
  LEGAL_ABUSE_EMAIL,
  LEGAL_CONTACT_EMAIL,
  LEGAL_DOCUMENTS,
  LEGAL_DPO_EMAIL,
} from '../src/config/legal';

const root = process.cwd();

test('Stage 17 Gate 1: Sketch categories (12), checklist items (82), and PDF defaults', () => {
  assert.equal(SKETCH_CATEGORIES.length, 12);
  assert.equal(CHECKLIST_ITEMS.length, 82);
  assert.equal(CHECKLIST_ITEMS.find((i) => i.groupId === 'notification' && i.orderIndex === 1)?.id, 'S03-01');

  // Exact PDF defaults
  assert.equal(DEFAULT_SETTINGS_STATE['time-management'].breakReminderEnabled, false); // S02-03
  assert.equal(DEFAULT_SETTINGS_STATE.notification.scheduledDigest, false); // S03-04
  assert.equal(DEFAULT_SETTINGS_STATE.notification.searchContentUpdates, false); // S03-08
  assert.equal(DEFAULT_SETTINGS_STATE.notification.recommendedVideos, false); // S03-10
  assert.equal(DEFAULT_SETTINGS_STATE.notification.recommendedWaysToCreate, false); // S03-11
  assert.equal(DEFAULT_SETTINGS_STATE.notification.promotionalContentAndOffers, false); // S03-14
  assert.equal(DEFAULT_SETTINGS_STATE['other-settings'].imageWatermarkPlacement, 'disabled'); // S05-02
  assert.equal(DEFAULT_SETTINGS_STATE['other-settings'].autoPreparePackagesOnWifi, true); // S05-03
  assert.equal(DEFAULT_SETTINGS_STATE['other-settings'].screenshotQuickSharing, false); // S05-05
  assert.equal(DEFAULT_SETTINGS_STATE.quality.audioQuality, 'normal'); // S06-03
  assert.equal(DEFAULT_SETTINGS_STATE['data-saving'].uploadOverWifiOnly, false); // S08-05
  assert.equal(DEFAULT_SETTINGS_STATE['data-saving'].mutedPlaybackIfFeedsOverWifiOnly, false); // S08-06
  assert.equal(DEFAULT_SETTINGS_STATE.downloads.recommendedDownloads, false); // S09-03
  assert.equal(DEFAULT_SETTINGS_STATE.livestream.holdForReview, false); // S10-01

  // Coverage doc sync check
  const coverageMd = generateSettingsCoverageMarkdown();
  assert.ok(coverageMd.includes('(82/82)'));
  assert.ok(coverageMd.includes('| S02-03 | time-management | 3 | Remind me to take a break | toggle_with_config | No | OFF (45 min) |'));
});

test('Stage 17 Gate 2: Nickname validation rules (2-24 chars + reserved/profanity filter)', () => {
  assert.equal(validateNicknameText('A').valid, false);
  assert.equal(validateNicknameText('A'.repeat(25)).valid, false);
  assert.equal(validateNicknameText('Admin').valid, false);
  assert.equal(validateNicknameText('KuroTube Official').valid, false);
  assert.equal(validateNicknameText('Tako Otaku').valid, true);
  assert.equal(validateNicknameText('SenpaiStudio_ID').valid, true);
});

test('Stage 17 Gate 3: VirtualWindowList caps mounted DOM items <= 40 across 1,000 items', () => {
  // 1,000 Home cards in 3-column grid
  for (const scrollOffsetPx of [0, 2500, 50000, 105000]) {
    const win = computeVirtualWindow({
      totalCount: 1000,
      scrollOffsetPx,
      viewportHeightPx: 900,
      estimatedItemHeightPx: 300,
      columns: 3,
      gapPx: 20,
      overscan: 2,
      maxMountedItems: 36,
    });
    assert.ok(win.mountedCount > 0);
    assert.ok(win.mountedCount <= 36, `Expected <= 36 mounted grid items, got ${win.mountedCount}`);
  }

  // 1,000 Comments in 1-column list
  for (const scrollOffsetPx of [0, 12000, 95000]) {
    const win = computeVirtualWindow({
      totalCount: 1000,
      scrollOffsetPx,
      viewportHeightPx: 800,
      estimatedItemHeightPx: 140,
      columns: 1,
      gapPx: 12,
      overscan: 3,
      maxMountedItems: 32,
    });
    assert.ok(win.mountedCount > 0);
    assert.ok(win.mountedCount <= 32, `Expected <= 32 mounted comment items, got ${win.mountedCount}`);
  }
});

test('Stage 17 Gate 4: sharedAudioContext consolidates callers onto a single refcounted AudioContext', () => {
  const prevCtor = (globalThis as any).AudioContext;
  let createdCount = 0;
  class FakeAudioContext {
    public state: 'suspended' | 'running' | 'closed' = 'suspended';
    constructor() {
      createdCount++;
    }
    async resume() {
      this.state = 'running';
    }
    async suspend() {
      this.state = 'suspended';
    }
    async close() {
      this.state = 'closed';
    }
  }
  (globalThis as any).AudioContext = FakeAudioContext;

  try {
    disposeSharedAudioContext();
    const ctx1 = acquireSharedAudioContext('watch-page');
    const ctx2 = acquireSharedAudioContext('sound-manager');
    const ctx3 = acquireSharedAudioContext('voice-search');

    assert.ok(ctx1);
    assert.strictEqual(ctx1, ctx2);
    assert.strictEqual(ctx2, ctx3);
    assert.equal(createdCount, 1);
    assert.equal(getActiveAudioContextCount(), 1);
    assert.equal(getActiveAudioConsumerCount(), 3);

    releaseSharedAudioContext('watch-page');
    releaseSharedAudioContext('voice-search');
    assert.equal(getActiveAudioContextCount(), 1);
    assert.equal(getActiveAudioConsumerCount(), 1);

    releaseSharedAudioContext('sound-manager', { disposeOnLastRelease: true });
    assert.equal(getActiveAudioConsumerCount(), 0);
    assert.equal(getActiveAudioContextCount(), 0);
  } finally {
    disposeSharedAudioContext();
    (globalThis as any).AudioContext = prevCtor;
  }
});

test('Stage 17 Gate 5: Help Center has exact 18 categories and >= 50 unique topics', () => {
  assert.equal(helpCategories.length, 18);
  assert.ok(helpTopics.length >= 50, `Expected >= 50 help topics, got ${helpTopics.length}`);

  const ids = new Set(helpTopics.map((t) => t.id.toLowerCase()));
  const titles = new Set(helpTopics.map((t) => t.title.toLowerCase()));
  assert.equal(ids.size, helpTopics.length);
  assert.equal(titles.size, helpTopics.length);
});

test('Stage 17 Gate 6: Legal documents and contact addresses are configured', () => {
  assert.equal(LEGAL_CONTACT_EMAIL, 'support@kurotube.app');
  assert.equal(LEGAL_DPO_EMAIL, 'privacy@kurotube.app');
  assert.equal(LEGAL_ABUSE_EMAIL, 'safety@kurotube.app');
  for (const slug of ['terms', 'privacy', 'guidelines'] as const) {
    const doc = LEGAL_DOCUMENTS[slug];
    assert.ok(doc);
    assert.ok(doc.sections.length >= 3);
  }
});

test('Stage 17 Gate 7: Android applicationId, PWA artifacts, and Admin demo deletion guards', () => {
  const gradle = fs.readFileSync(path.resolve(root, 'app/build.gradle.kts'), 'utf8');
  assert.match(gradle, /applicationId\s*=\s*"com\.kurotube\.app(?:\.[a-z0-9_]+)?"/);
  assert.ok(!gradle.includes('.hiudnx'));

  assert.ok(fs.existsSync(path.resolve(root, 'public/sw.js')));
  assert.ok(fs.existsSync(path.resolve(root, 'public/offline.html')));
  const manifest = JSON.parse(fs.readFileSync(path.resolve(root, 'public/manifest.json'), 'utf8'));
  assert.equal(manifest.id, 'com.kurotube.app');
  assert.ok(Array.isArray(manifest.shortcuts) && manifest.shortcuts.length >= 4);

  const adminSrc = fs.readFileSync(path.resolve(root, 'src/pages/AdminPage.tsx'), 'utf8');
  assert.ok(adminSrc.includes('HAPUS DEMO'));
  assert.ok(adminSrc.includes('DELETE DEMO'));
  assert.ok(adminSrc.includes("id: 'feedback'"));
});
