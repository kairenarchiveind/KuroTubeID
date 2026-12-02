import { describe, it, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import {
  extractHashtags,
  extractMentions,
  tokenizeSocialText,
  isExternalHttpUrl,
  isTrustedInternalUrl,
  canAcceptDmFromPrivacy,
  findBlockedWords,
} from '../socialText.ts';
import {
  enforceRateLimit,
  checkSlowModeRemainingSec,
  clearRateLimitBucketsForTest,
} from '../rateLimiter.ts';

describe('Stage 8 B/C/D: Social Text Parser & Tokenization', () => {
  it('extracts unique normalized #hashtags and @mentions', () => {
    const text = 'Nonton bareng #Anime2026 #anime2026 bersama @Hoshino.Atelier dan @kuro_admin #Review!';
    assert.deepEqual(extractHashtags(text), ['anime2026', 'review']);
    assert.deepEqual(extractMentions(text), ['hoshino.atelier', 'kuro_admin']);
  });

  it('tokenizes text, hashtags, mentions, and strips trailing punctuation from URLs', () => {
    const tokens = tokenizeSocialText('Cek https://example.com/anime! lalu #Diskusi @kuro');
    assert.deepEqual(
      tokens.map((t) => [t.type, t.value]),
      [
        ['text', 'Cek '],
        ['url', 'https://example.com/anime'],
        ['text', '!'],
        ['text', ' lalu '],
        ['hashtag', '#Diskusi'],
        ['text', ' '],
        ['mention', '@kuro'],
      ]
    );
  });

  it('distinguishes external HTTP URLs from trusted KuroTube internal URLs', () => {
    assert.equal(isExternalHttpUrl('https://github.com/kuro'), true);
    assert.equal(isExternalHttpUrl('http://malicious.test/phish'), true);
    assert.equal(isExternalHttpUrl('javascript:alert(1)'), false);
    assert.equal(isTrustedInternalUrl('https://kurotube.app/#/watch/123'), true);
    assert.equal(isTrustedInternalUrl('https://external-site.org/foo'), false);
  });

  it('detects blocked words case-insensitively inside circle word filter', () => {
    const hits = findBlockedWords('Promo JUDI slot gacor!', ['judi', 'spamlink', 'gacor']);
    assert.deepEqual(hits, ['judi', 'gacor']);
    assert.deepEqual(findBlockedWords('Diskusi episode terbaru', ['judi']), []);
  });
});

describe('Stage 8 A: DM Privacy Gate (everyone / followers / nobody)', () => {
  it('routes non-followers into message requests when setting is everyone', () => {
    const res = canAcceptDmFromPrivacy({
      setting: 'everyone',
      senderIsFollower: false,
      isSelf: false,
    });
    assert.equal(res.allowed, true);
    assert.equal(res.asRequest, true);
  });

  it('accepts directly for followers when setting is everyone or followers', () => {
    const res = canAcceptDmFromPrivacy({
      setting: 'followers',
      senderIsFollower: true,
      isSelf: false,
    });
    assert.equal(res.allowed, true);
    assert.equal(res.asRequest, false);
  });

  it('blocks non-followers when setting is followers, and blocks all when setting is nobody', () => {
    const followersOnly = canAcceptDmFromPrivacy({
      setting: 'followers',
      senderIsFollower: false,
      isSelf: false,
    });
    assert.equal(followersOnly.allowed, false);

    const nobody = canAcceptDmFromPrivacy({
      setting: 'nobody',
      senderIsFollower: true,
      isSelf: false,
    });
    assert.equal(nobody.allowed, false);
  });
});

describe('Stage 8 C/D: Client Rate Limiter & Circle Slow Mode', () => {
  beforeEach(() => {
    clearRateLimitBucketsForTest();
  });

  it('enforces sliding-window action quotas and recovers once window expires', () => {
    const rule = { key: 'dm:u1', maxActions: 2, windowMs: 10_000, label: 'pesan' };
    enforceRateLimit(rule, 1000);
    enforceRateLimit(rule, 2000);
    assert.throws(() => enforceRateLimit(rule, 3000), /Terlalu cepat/i);
    // Window passes for oldest action (1000 + 10_000 < 12_000)
    enforceRateLimit(rule, 12_000);
  });

  it('computes Circle slow-mode cooldown for members and bypasses moderators/owners', () => {
    const lastIso = new Date(50_000).toISOString();
    assert.equal(
      checkSlowModeRemainingSec({ lastSentAtIso: lastIso, slowModeSec: 15, isPrivileged: false, nowMs: 55_000 }),
      10
    );
    assert.equal(
      checkSlowModeRemainingSec({ lastSentAtIso: lastIso, slowModeSec: 15, isPrivileged: false, nowMs: 65_000 }),
      0
    );
    assert.equal(
      checkSlowModeRemainingSec({ lastSentAtIso: lastIso, slowModeSec: 15, isPrivileged: true, nowMs: 55_000 }),
      0
    );
  });
});
