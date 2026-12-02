import type { WhoCanMessageSetting } from '../types';

export interface SocialTextToken {
  type: 'text' | 'hashtag' | 'mention' | 'url';
  value: string;
}

const TOKEN_REGEX = /(#[a-zA-Z0-9_\u00C0-\u024F]{1,40}|@[a-zA-Z0-9_.-]{2,30}|https?:\/\/[^\s<>"']+)/g;

export function extractHashtags(text: string): string[] {
  if (!text) return [];
  const matches = text.match(/#([a-zA-Z0-9_\u00C0-\u024F]{1,40})/g) || [];
  const seen = new Set<string>();
  const out: string[] = [];
  for (const m of matches) {
    const clean = m.slice(1).toLowerCase();
    if (clean && !seen.has(clean)) {
      seen.add(clean);
      out.push(clean);
    }
  }
  return out;
}

export function extractMentions(text: string): string[] {
  if (!text) return [];
  const matches = text.match(/@([a-zA-Z0-9_.-]{2,30})/g) || [];
  const seen = new Set<string>();
  const out: string[] = [];
  for (const m of matches) {
    const clean = m.slice(1).toLowerCase();
    if (clean && !seen.has(clean)) {
      seen.add(clean);
      out.push(clean);
    }
  }
  return out;
}

export function tokenizeSocialText(text: string): SocialTextToken[] {
  if (!text) return [];
  const tokens: SocialTextToken[] = [];
  let lastIndex = 0;
  TOKEN_REGEX.lastIndex = 0;

  let match: RegExpExecArray | null;
  while ((match = TOKEN_REGEX.exec(text)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ type: 'text', value: text.slice(lastIndex, match.index) });
    }
    const raw = match[0];
    if (raw.startsWith('#')) {
      tokens.push({ type: 'hashtag', value: raw });
    } else if (raw.startsWith('@')) {
      tokens.push({ type: 'mention', value: raw });
    } else {
      // Strip trailing punctuation like .,!)
      const cleanedUrl = raw.replace(/[),.;!?]+$/, '');
      tokens.push({ type: 'url', value: cleanedUrl });
      if (cleanedUrl.length < raw.length) {
        tokens.push({ type: 'text', value: raw.slice(cleanedUrl.length) });
      }
    }
    lastIndex = match.index + raw.length;
  }

  if (lastIndex < text.length) {
    tokens.push({ type: 'text', value: text.slice(lastIndex) });
  }
  return tokens;
}

export function isExternalHttpUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function isTrustedInternalUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.toLowerCase();
    return host === 'kurotube.app' || host === 'www.kurotube.app' || host === 'localhost';
  } catch {
    return true;
  }
}

export function canAcceptDmFromPrivacy(params: {
  setting?: WhoCanMessageSetting;
  senderIsFollower: boolean;
  isSelf: boolean;
}): { allowed: boolean; asRequest: boolean; reason?: string } {
  if (params.isSelf) return { allowed: true, asRequest: false };
  const mode: WhoCanMessageSetting = params.setting || 'everyone';
  if (mode === 'nobody') {
    return {
      allowed: false,
      asRequest: false,
      reason: 'Pengguna ini menonaktifkan pesan langsung baru.',
    };
  }
  if (mode === 'followers') {
    if (!params.senderIsFollower) {
      return {
        allowed: false,
        asRequest: false,
        reason: 'Hanya pengikut atau kontak yang diizinkan mengirim pesan ke pengguna ini.',
      };
    }
    return { allowed: true, asRequest: false };
  }
  // 'everyone': non-followers land in Message Requests so user can accept/decline
  return {
    allowed: true,
    asRequest: !params.senderIsFollower,
  };
}

export function findBlockedWords(text: string, blockedWords: string[]): string[] {
  if (!text || !blockedWords || blockedWords.length === 0) return [];
  const lower = text.toLowerCase();
  const matched: string[] = [];
  for (const w of blockedWords) {
    const clean = w.trim().toLowerCase();
    if (!clean) continue;
    if (lower.includes(clean)) matched.push(clean);
  }
  return matched;
}
