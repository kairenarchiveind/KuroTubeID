import { lt } from '../i18n/langHelper';

export interface PortableSubscriptionEntry {
  channelId?: string;
  title: string;
  handle?: string;
  feedUrl?: string;
  htmlUrl?: string;
}

export interface PortablePlaylistEntry {
  id?: string;
  title: string;
  description?: string;
  visibility?: 'public' | 'unlisted' | 'private';
  videoIds: string[];
}

export interface LibraryPortabilityBundle {
  schema: 'kurotube.library.v1';
  exportedAt: string;
  subscriptions: PortableSubscriptionEntry[];
  playlists: PortablePlaylistEntry[];
}

function escapeXml(value: string): string {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function unescapeXml(value: string): string {
  return String(value || '')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
}

export function exportSubscriptionsToOpml(
  subscriptions: PortableSubscriptionEntry[],
  ownerLabel = 'KuroTube User'
): string {
  const safeOwner = escapeXml(ownerLabel);
  const outlines = subscriptions
    .filter((s) => (s.title || s.handle || s.channelId || '').trim().length > 0)
    .map((sub) => {
      const text = escapeXml(sub.title || sub.handle || sub.channelId || 'Channel');
      const handleSlug = (sub.handle || '').replace(/^@+/, '');
      const htmlUrl = escapeXml(
        sub.htmlUrl ||
          (handleSlug ? `https://kurotube.app/@${handleSlug}` : `https://kurotube.app/channel/${sub.channelId || ''}`)
      );
      const xmlUrl = escapeXml(
        sub.feedUrl ||
          `https://kurotube.app/feeds/videos.xml?channel_id=${encodeURIComponent(sub.channelId || handleSlug)}`
      );
      const chIdAttr = sub.channelId ? ` kuroChannelId="${escapeXml(sub.channelId)}"` : '';
      const handleAttr = sub.handle ? ` kuroHandle="${escapeXml(sub.handle)}"` : '';
      return `      <outline type="rss" text="${text}" title="${text}" xmlUrl="${xmlUrl}" htmlUrl="${htmlUrl}"${chIdAttr}${handleAttr} />`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<opml version="2.0">
  <head>
    <title>${safeOwner} - KuroTube Subscriptions</title>
    <dateCreated>${new Date().toUTCString()}</dateCreated>
  </head>
  <body>
    <outline text="KuroTube Subscriptions" title="KuroTube Subscriptions">
${outlines}
    </outline>
  </body>
</opml>
`;
}

export const MAX_OPML_OUTLINES = 200;
export const MAX_OPML_BYTES = 512 * 1024;

export interface OpmlValidationFailure {
  index: number;
  title: string;
  url?: string;
  reason: string;
}

export interface OpmlParseResult {
  entries: PortableSubscriptionEntry[];
  invalidEntries: OpmlValidationFailure[];
  truncatedCount: number;
  totalOutlinesSeen: number;
}

function isBlockedPrivateOrLoopbackHost(hostname: string): boolean {
  const host = hostname.trim().toLowerCase().replace(/^\[|\]$/g, '');
  if (!host) return true;
  if (
    host === 'localhost' ||
    host === 'ip6-localhost' ||
    host === '0.0.0.0' ||
    host === '::1' ||
    host === '::' ||
    host.endsWith('.local') ||
    host.endsWith('.internal') ||
    host.endsWith('.localhost')
  ) {
    return true;
  }
  if (/^127\./.test(host) || /^10\./.test(host) || /^0\./.test(host)) return true;
  if (/^192\.168\./.test(host) || /^169\.254\./.test(host)) return true;
  const m172 = /^172\.(\d{1,3})\./.exec(host);
  if (m172) {
    const second = Number(m172[1]);
    if (second >= 16 && second <= 31) return true;
  }
  if (/^(fc|fd|fe80)/i.test(host)) return true;
  return false;
}

export function validateSafeExternalUrl(rawUrl: string): {
  valid: boolean;
  normalizedUrl?: string;
  reason?: string;
} {
  const trimmed = String(rawUrl || '').trim();
  if (!trimmed) {
    return { valid: false, reason: 'URL kosong.' };
  }
  if (/^(\/\/|javascript:|data:|vbscript:|file:|blob:)/i.test(trimmed)) {
    return { valid: false, reason: 'Protokol URL tidak diizinkan demi keamanan.' };
  }
  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return { valid: false, reason: 'Format URL tidak valid.' };
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    return { valid: false, reason: `Protokol ${parsed.protocol} tidak didukung.` };
  }
  if (parsed.username || parsed.password) {
    return { valid: false, reason: 'URL dengan kredensial tersemat tidak diizinkan.' };
  }
  if (isBlockedPrivateOrLoopbackHost(parsed.hostname)) {
    return { valid: false, reason: 'Host lokal atau jaringan privat (SSRF) diblokir.' };
  }
  return { valid: true, normalizedUrl: parsed.toString() };
}

function extractXmlAttr(tag: string, attrName: string): string | undefined {
  const regex = new RegExp(`\\b${attrName}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, 'i');
  const m = regex.exec(tag);
  if (!m) return undefined;
  return unescapeXml(m[1] ?? m[2] ?? '').trim();
}

export function parseOpmlDetailed(
  opmlText: string,
  maxOutlines: number = MAX_OPML_OUTLINES
): OpmlParseResult {
  const text = String(opmlText || '');
  if (text.length > MAX_OPML_BYTES) {
    throw new Error(
      lt(
        `OPML size exceeds the safety limit (${Math.round(MAX_OPML_BYTES / 1024)} KB).`,
        `Ukuran OPML melebihi batas aman (${Math.round(MAX_OPML_BYTES / 1024)} KB).`
      )
    );
  }
  if (/<!DOCTYPE\b|<!ENTITY\b/i.test(text)) {
    throw new Error(
      lt(
        'XML documents with external DOCTYPE/ENTITY are rejected for security (XXE guard).',
        'Dokumen XML dengan DOCTYPE/ENTITY eksternal ditolak demi keamanan (XXE guard).'
      )
    );
  }

  const entries: PortableSubscriptionEntry[] = [];
  const invalidEntries: OpmlValidationFailure[] = [];
  const seen = new Set<string>();
  const outlineRegex = /<outline\b([^>]*?)\/?>/gi;
  const cap = Math.max(1, Math.min(MAX_OPML_OUTLINES, maxOutlines));

  let match: RegExpExecArray | null;
  let totalOutlinesSeen = 0;
  let truncatedCount = 0;

  while ((match = outlineRegex.exec(text)) !== null) {
    const attrs = match[1] || '';
    const type = extractXmlAttr(attrs, 'type');
    const xmlUrl = extractXmlAttr(attrs, 'xmlUrl');
    const htmlUrl = extractXmlAttr(attrs, 'htmlUrl');
    const title = extractXmlAttr(attrs, 'title') || extractXmlAttr(attrs, 'text') || '';
    const kuroChannelId = extractXmlAttr(attrs, 'kuroChannelId');
    const kuroHandle = extractXmlAttr(attrs, 'kuroHandle');

    // Skip container group outline without feed/channel info
    if (!xmlUrl && !htmlUrl && !kuroChannelId && !kuroHandle && type !== 'rss') {
      continue;
    }

    totalOutlinesSeen += 1;
    if (entries.length >= cap) {
      truncatedCount += 1;
      continue;
    }

    let safeXmlUrl: string | undefined;
    if (xmlUrl) {
      const check = validateSafeExternalUrl(xmlUrl);
      if (!check.valid) {
        invalidEntries.push({
          index: totalOutlinesSeen,
          title: title || xmlUrl,
          url: xmlUrl,
          reason: check.reason || lt('Unsafe xmlUrl.', 'xmlUrl tidak aman.'),
        });
        continue;
      }
      safeXmlUrl = check.normalizedUrl;
    }

    let safeHtmlUrl: string | undefined;
    if (htmlUrl) {
      const check = validateSafeExternalUrl(htmlUrl);
      if (!check.valid) {
        invalidEntries.push({
          index: totalOutlinesSeen,
          title: title || htmlUrl,
          url: htmlUrl,
          reason: check.reason || lt('Unsafe htmlUrl.', 'htmlUrl tidak aman.'),
        });
        continue;
      }
      safeHtmlUrl = check.normalizedUrl;
    }

    let channelId = kuroChannelId;
    if (!channelId && safeXmlUrl) {
      const qMatch = /[?&]channel_id=([^&\s]+)/i.exec(safeXmlUrl);
      if (qMatch) channelId = decodeURIComponent(qMatch[1]);
    }
    let handle = kuroHandle;
    if (!handle && safeHtmlUrl) {
      const hMatch = /\/@([a-zA-Z0-9_.-]+)/.exec(safeHtmlUrl);
      if (hMatch) handle = `@${hMatch[1]}`;
    }

    const dedupeKey = (channelId || handle || safeXmlUrl || title).toLowerCase();
    if (!dedupeKey || seen.has(dedupeKey)) continue;
    seen.add(dedupeKey);

    entries.push({
      channelId: channelId || undefined,
      title: (title || handle || channelId || 'Channel').slice(0, 120),
      handle: handle || undefined,
      feedUrl: safeXmlUrl,
      htmlUrl: safeHtmlUrl,
    });
  }

  return {
    entries,
    invalidEntries,
    truncatedCount,
    totalOutlinesSeen,
  };
}

export function parseOpmlSubscriptions(opmlText: string): PortableSubscriptionEntry[] {
  return parseOpmlDetailed(opmlText).entries;
}

export function buildLibraryPortabilityBundle(input: {
  subscriptions?: PortableSubscriptionEntry[];
  playlists?: PortablePlaylistEntry[];
}): LibraryPortabilityBundle {
  return {
    schema: 'kurotube.library.v1',
    exportedAt: new Date().toISOString(),
    subscriptions: (input.subscriptions || []).map((s) => ({
      channelId: s.channelId,
      title: s.title,
      handle: s.handle,
      feedUrl: s.feedUrl,
      htmlUrl: s.htmlUrl,
    })),
    playlists: (input.playlists || []).map((p) => ({
      id: p.id,
      title: p.title,
      description: p.description || '',
      visibility: p.visibility || 'private',
      videoIds: Array.isArray(p.videoIds) ? p.videoIds : [],
    })),
  };
}

export function parseLibraryPortabilityInput(rawText: string): {
  subscriptions: PortableSubscriptionEntry[];
  playlists: PortablePlaylistEntry[];
} {
  const trimmed = (rawText || '').trim();
  if (!trimmed) {
    return { subscriptions: [], playlists: [] };
  }

  if (trimmed.startsWith('<') || /<opml\b/i.test(trimmed)) {
    return {
      subscriptions: parseOpmlSubscriptions(trimmed),
      playlists: [],
    };
  }

  let parsed: any;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    throw new Error(
      lt(
        'Unrecognized file format. Use a valid JSON or OPML file.',
        'Format berkas tidak dikenali. Gunakan JSON atau OPML yang valid.'
      )
    );
  }

  const rawSubs = Array.isArray(parsed?.subscriptions)
    ? parsed.subscriptions
    : Array.isArray(parsed?.channels)
      ? parsed.channels
      : [];

  const rawPlaylists = Array.isArray(parsed?.playlists)
    ? parsed.playlists
    : Array.isArray(parsed)
      ? parsed
      : [];

  const subscriptions: PortableSubscriptionEntry[] = rawSubs
    .filter((s: any) => s && (s.title || s.channelTitle || s.channelId || s.handle))
    .map((s: any) => ({
      channelId: typeof s.channelId === 'string' ? s.channelId : typeof s.id === 'string' ? s.id : undefined,
      title: String(s.title || s.channelTitle || s.handle || 'Channel'),
      handle: typeof s.handle === 'string' ? s.handle : undefined,
      feedUrl: typeof s.feedUrl === 'string' ? s.feedUrl : undefined,
      htmlUrl: typeof s.htmlUrl === 'string' ? s.htmlUrl : undefined,
    }));

  const playlists: PortablePlaylistEntry[] = rawPlaylists
    .filter((p: any) => p && typeof p.title === 'string' && p.title.trim().length > 0)
    .map((p: any) => ({
      id: typeof p.id === 'string' ? p.id : undefined,
      title: String(p.title).trim().slice(0, 100),
      description: typeof p.description === 'string' ? p.description.slice(0, 500) : '',
      visibility:
        p.visibility === 'public' || p.visibility === 'unlisted' || p.visibility === 'private'
          ? p.visibility
          : 'private',
      videoIds: Array.isArray(p.videoIds)
        ? p.videoIds.filter((id: any) => typeof id === 'string' && id.trim().length > 0)
        : [],
    }));

  return { subscriptions, playlists };
}

export function triggerTextFileDownload(
  filename: string,
  content: string,
  mimeType: string = 'application/json;charset=utf-8'
): void {
  if (typeof document === 'undefined' || typeof URL === 'undefined') return;
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}
