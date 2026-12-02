import { authService, dataService } from './coreInstances';
import { idbGet, idbGetAll, idbPut } from './local/indexedDb';
import { getCanonicalAppOrigin } from './embedShareService';
import { sha256Hex } from '../utils/securityCrypto';
import { lt } from '../i18n/langHelper';
import {
  MAX_OPML_OUTLINES,
  OpmlParseResult,
  parseOpmlDetailed,
  PortableSubscriptionEntry,
} from '../utils/libraryPortability';
import {
  AuthUser,
  ChannelDoc,
  OpmlImportPreviewItem,
  PlaylistDoc,
  PrivateVaultDoc,
  RssFeedFormat,
  RssFeedTargetType,
  SeriesDoc,
  SeriesEpisodeDoc,
  VideoDoc,
} from '../types';

export interface GeneratedFeedResult {
  status: number;
  contentType: string;
  xml: string;
  etag: string;
  title: string;
  feedUrl: string;
  totalItems: number;
  page: number;
  limit: number;
  totalPages: number;
  hasMore: boolean;
  error?: string;
}

function escapeXml(value: string): string {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function toRfc822Date(iso?: string): string {
  const ms = Date.parse(iso || '');
  return new Date(Number.isFinite(ms) ? ms : Date.now()).toUTCString();
}

function toRfc3339Date(iso?: string): string {
  const ms = Date.parse(iso || '');
  return new Date(Number.isFinite(ms) ? ms : Date.now()).toISOString();
}

export function buildFeedEndpointUrl(params: {
  targetType: RssFeedTargetType;
  targetId: string;
  format: RssFeedFormat;
  page?: number;
  limit?: number;
  baseOrigin?: string;
}): string {
  const origin = getCanonicalAppOrigin(params.baseOrigin);
  const qs = new URLSearchParams();
  qs.set('format', params.format);
  if (params.page && params.page > 1) qs.set('page', String(params.page));
  if (params.limit && params.limit !== 25) qs.set('limit', String(params.limit));
  return `${origin}/feeds/${encodeURIComponent(params.targetType)}/${encodeURIComponent(params.targetId)}.xml?${qs.toString()}`;
}

async function getVaultHiddenVideoIds(): Promise<Set<string>> {
  const vaults = await idbGetAll<PrivateVaultDoc>('private_vault').catch(() => []);
  const hidden = new Set<string>();
  for (const v of vaults) {
    for (const vid of v.videoIds || []) hidden.add(vid);
  }
  return hidden;
}

function isPublicFeedEligible(video: VideoDoc | undefined | null, vaultHiddenIds: Set<string>): video is VideoDoc {
  if (!video) return false;
  if (vaultHiddenIds.has(video.id)) return false;
  if (video.visibility !== 'public') return false;
  if (video.moderationStatus !== 'approved') return false;
  if (video.status === 'failed') return false;
  return true;
}

export async function generateFeedXml(input: {
  targetType: RssFeedTargetType;
  targetId: string;
  format?: RssFeedFormat;
  page?: number;
  limit?: number;
  baseOrigin?: string;
}): Promise<GeneratedFeedResult> {
  const format: RssFeedFormat = input.format === 'atom' ? 'atom' : 'rss';
  const page = Math.max(1, Math.floor(Number(input.page) || 1));
  const limit = Math.max(1, Math.min(50, Math.floor(Number(input.limit) || 25)));
  const origin = getCanonicalAppOrigin(input.baseOrigin);
  const selfUrl = buildFeedEndpointUrl({
    targetType: input.targetType,
    targetId: input.targetId,
    format,
    page,
    limit,
    baseOrigin: origin,
  });

  const [allVideos, vaultHidden] = await Promise.all([
    idbGetAll<VideoDoc>('videos').catch(() => []),
    getVaultHiddenVideoIds(),
  ]);
  const videoMap = new Map<string, VideoDoc>(allVideos.map((v) => [v.id, v]));

  let feedTitle = '';
  let feedDescription = '';
  let htmlLink = `${origin}/`;
  let feedItems: VideoDoc[] = [];

  if (input.targetType === 'channel') {
    const channel = await idbGet<ChannelDoc>('channels', input.targetId).catch(() => null);
    if (!channel) {
      return {
        status: 404,
        contentType: 'application/json',
        xml: '',
        etag: '',
        title: '',
        feedUrl: selfUrl,
        totalItems: 0,
        page,
        limit,
        totalPages: 1,
        hasMore: false,
        error: lt('Channel not found.', 'Kanal tidak ditemukan.'),
      };
    }
    feedTitle = `${channel.title} — KuroTube`;
    feedDescription = channel.description || lt(`Latest video feed from ${channel.title}.`, `Feed video terbaru dari ${channel.title}.`);
    htmlLink = `${origin}/#/channel/${encodeURIComponent(channel.id)}`;
    feedItems = allVideos
      .filter((v) => v.channelId === channel.id && isPublicFeedEligible(v, vaultHidden))
      .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
  } else if (input.targetType === 'series') {
    const series = await idbGet<SeriesDoc>('series', input.targetId).catch(() => null);
    if (!series) {
      return {
        status: 404,
        contentType: 'application/json',
        xml: '',
        etag: '',
        title: '',
        feedUrl: selfUrl,
        totalItems: 0,
        page,
        limit,
        totalPages: 1,
        hasMore: false,
        error: lt('Series not found.', 'Seri tidak ditemukan.'),
      };
    }
    feedTitle = `${series.title} (${series.channelName}) — KuroTube`;
    feedDescription = series.synopsis || lt(`Latest episodes for series ${series.title}.`, `Episode terbaru untuk seri ${series.title}.`);
    htmlLink = `${origin}/#/series/${encodeURIComponent(series.id)}`;

    const episodes = await idbGetAll<SeriesEpisodeDoc>('series_episodes').catch(() => []);
    const matchedEpisodes = episodes
      .filter((e) => e.seriesId === series.id)
      .sort((a, b) => Date.parse(b.releaseDate || b.createdAt) - Date.parse(a.releaseDate || a.createdAt));

    for (const ep of matchedEpisodes) {
      const vid = videoMap.get(ep.videoId);
      if (isPublicFeedEligible(vid, vaultHidden)) {
        feedItems.push({
          ...vid,
          title: `Ep ${ep.episodeNumber}: ${ep.title || vid.title}`,
          createdAt: ep.releaseDate || vid.createdAt,
        });
      }
    }
  } else if (input.targetType === 'playlist') {
    const playlist = await idbGet<PlaylistDoc>('playlists', input.targetId).catch(() => null);
    if (!playlist) {
      return {
        status: 404,
        contentType: 'application/json',
        xml: '',
        etag: '',
        title: '',
        feedUrl: selfUrl,
        totalItems: 0,
        page,
        limit,
        totalPages: 1,
        hasMore: false,
        error: lt('Playlist not found.', 'Playlist tidak ditemukan.'),
      };
    }
    if (playlist.visibility === 'private' || playlist.visibility === 'unlisted') {
      return {
        status: 403,
        contentType: 'application/json',
        xml: '',
        etag: '',
        title: '',
        feedUrl: selfUrl,
        totalItems: 0,
        page,
        limit,
        totalPages: 1,
        hasMore: false,
        error: lt('Private or unlisted playlists are not exposed via public feeds.', 'Playlist privat atau unlisted tidak diekspos melalui feed publik.'),
      };
    }
    feedTitle = `${playlist.title} — ${lt('KuroTube Playlist', 'Playlist KuroTube')}`;
    feedDescription = playlist.description || lt(`Public playlist ${playlist.title}.`, `Daftar putar publik ${playlist.title}.`);
    htmlLink = `${origin}/#/library/${encodeURIComponent(playlist.id)}`;
    for (const vidId of playlist.videoIds || []) {
      const vid = videoMap.get(vidId);
      if (isPublicFeedEligible(vid, vaultHidden)) {
        feedItems.push(vid);
      }
    }
  }

  const totalItems = feedItems.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / limit));
  const offset = (page - 1) * limit;
  const pageItems = feedItems.slice(offset, offset + limit);
  const hasMore = page < totalPages;
  const nextUrl = hasMore
    ? buildFeedEndpointUrl({
        targetType: input.targetType,
        targetId: input.targetId,
        format,
        page: page + 1,
        limit,
        baseOrigin: origin,
      })
    : '';
  const updatedIso = toRfc3339Date(pageItems[0]?.updatedAt || pageItems[0]?.createdAt);

  let xml = '';
  if (format === 'atom') {
    const entriesXml = pageItems
      .map((item) => {
        const watchUrl = `${origin}/#/watch/${encodeURIComponent(item.id)}`;
        const summary = escapeXml((item.description || item.title).slice(0, 600));
        const mediaBlock = item.videoUrl
          ? `<media:content url="${escapeXml(item.videoUrl)}" medium="video" duration="${item.duration || 0}" />`
          : '';
        const thumbBlock = item.thumbnailUrl
          ? `<media:thumbnail url="${escapeXml(item.thumbnailUrl)}" />`
          : '';
        return `  <entry>
    <id>urn:kurotube:video:${escapeXml(item.id)}</id>
    <title>${escapeXml(item.title)}</title>
    <link rel="alternate" type="text/html" href="${escapeXml(watchUrl)}" />
    <published>${toRfc3339Date(item.createdAt)}</published>
    <updated>${toRfc3339Date(item.updatedAt || item.createdAt)}</updated>
    <author><name>${escapeXml(item.channelName)}</name></author>
    <summary type="text">${summary}</summary>
    ${mediaBlock}
    ${thumbBlock}
  </entry>`;
      })
      .join('\n');

    xml = `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom" xmlns:media="http://search.yahoo.com/mrss/">
  <id>urn:kurotube:feed:${escapeXml(input.targetType)}:${escapeXml(input.targetId)}</id>
  <title>${escapeXml(feedTitle)}</title>
  <subtitle>${escapeXml(feedDescription)}</subtitle>
  <updated>${updatedIso}</updated>
  <link rel="alternate" type="text/html" href="${escapeXml(htmlLink)}" />
  <link rel="self" type="application/atom+xml" href="${escapeXml(selfUrl)}" />
  ${nextUrl ? `<link rel="next" type="application/atom+xml" href="${escapeXml(nextUrl)}" />` : ''}
${entriesXml}
</feed>`;
  } else {
    const itemsXml = pageItems
      .map((item) => {
        const watchUrl = `${origin}/#/watch/${encodeURIComponent(item.id)}`;
        const desc = escapeXml((item.description || item.title).slice(0, 600));
        const enclosure = item.videoUrl
          ? `<enclosure url="${escapeXml(item.videoUrl)}" length="${item.fileSizeBytes || 0}" type="video/mp4" />`
          : '';
        const mediaContent = item.videoUrl
          ? `<media:content url="${escapeXml(item.videoUrl)}" medium="video" duration="${item.duration || 0}" />`
          : '';
        const mediaThumb = item.thumbnailUrl
          ? `<media:thumbnail url="${escapeXml(item.thumbnailUrl)}" />`
          : '';
        return `    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${escapeXml(watchUrl)}</link>
      <guid isPermaLink="false">urn:kurotube:video:${escapeXml(item.id)}</guid>
      <pubDate>${toRfc822Date(item.createdAt)}</pubDate>
      <author>${escapeXml(item.channelName)}</author>
      <description>${desc}</description>
      ${enclosure}
      ${mediaContent}
      ${mediaThumb}
    </item>`;
      })
      .join('\n');

    xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:media="http://search.yahoo.com/mrss/">
  <channel>
    <title>${escapeXml(feedTitle)}</title>
    <link>${escapeXml(htmlLink)}</link>
    <description>${escapeXml(feedDescription)}</description>
    <lastBuildDate>${toRfc822Date(updatedIso)}</lastBuildDate>
    <atom:link href="${escapeXml(selfUrl)}" rel="self" type="application/rss+xml" />
    ${nextUrl ? `<atom:link href="${escapeXml(nextUrl)}" rel="next" type="application/rss+xml" />` : ''}
${itemsXml}
  </channel>
</rss>`;
  }

  const hash = await sha256Hex(`${input.targetType}:${input.targetId}:${format}:${page}:${xml}`);
  return {
    status: 200,
    contentType: format === 'atom' ? 'application/atom+xml; charset=utf-8' : 'application/rss+xml; charset=utf-8',
    xml,
    etag: `W/"${hash.slice(0, 16)}"`,
    title: feedTitle,
    feedUrl: selfUrl,
    totalItems,
    page,
    limit,
    totalPages,
    hasMore,
  };
}

export interface OpmlPreviewSummary {
  items: OpmlImportPreviewItem[];
  readyCount: number;
  duplicateCount: number;
  invalidCount: number;
  unresolvedCount: number;
  truncatedCount: number;
  maxLimit: number;
}

export async function previewOpmlImport(
  opmlText: string,
  followedChannelIds: string[]
): Promise<OpmlPreviewSummary> {
  const parsed: OpmlParseResult = parseOpmlDetailed(opmlText, MAX_OPML_OUTLINES);
  const channels = await idbGetAll<ChannelDoc>('channels').catch(() => []);
  const followedSet = new Set(followedChannelIds);

  const byId = new Map<string, ChannelDoc>();
  const byHandle = new Map<string, ChannelDoc>();
  const byTitle = new Map<string, ChannelDoc>();

  for (const ch of channels) {
    byId.set(ch.id.toLowerCase(), ch);
    if (ch.handle) {
      byHandle.set(ch.handle.toLowerCase().replace(/^@+/, ''), ch);
    }
    byTitle.set(ch.title.trim().toLowerCase(), ch);
  }

  const items: OpmlImportPreviewItem[] = [];

  for (const bad of parsed.invalidEntries) {
    items.push({
      index: bad.index,
      title: bad.title,
      feedUrl: bad.url,
      status: 'invalid_url',
      reason: bad.reason,
    });
  }

  parsed.entries.forEach((entry: PortableSubscriptionEntry, idx: number) => {
    const cleanHandle = (entry.handle || '').toLowerCase().replace(/^@+/, '');
    const matched =
      (entry.channelId ? byId.get(entry.channelId.toLowerCase()) : undefined) ||
      (cleanHandle ? byHandle.get(cleanHandle) : undefined) ||
      byTitle.get(entry.title.trim().toLowerCase());

    if (!matched) {
      items.push({
        index: idx + 1,
        title: entry.title,
        channelId: entry.channelId,
        handle: entry.handle,
        feedUrl: entry.feedUrl,
        htmlUrl: entry.htmlUrl,
        status: 'unresolved',
        reason: lt('Channel not found in local KuroTube directory.', 'Kanal tidak ditemukan pada direktori KuroTube lokal.'),
      });
      return;
    }

    if (followedSet.has(matched.id)) {
      items.push({
        index: idx + 1,
        title: entry.title,
        channelId: entry.channelId,
        handle: entry.handle,
        feedUrl: entry.feedUrl,
        htmlUrl: entry.htmlUrl,
        resolvedChannelId: matched.id,
        resolvedChannelName: matched.title,
        status: 'duplicate',
        reason: lt('Already subscribed.', 'Sudah diikuti sebelumnya.'),
      });
      return;
    }

    items.push({
      index: idx + 1,
      title: entry.title,
      channelId: entry.channelId,
      handle: entry.handle,
      feedUrl: entry.feedUrl,
      htmlUrl: entry.htmlUrl,
      resolvedChannelId: matched.id,
      resolvedChannelName: matched.title,
      status: 'ready',
    });
  });

  return {
    items,
    readyCount: items.filter((i) => i.status === 'ready').length,
    duplicateCount: items.filter((i) => i.status === 'duplicate').length,
    invalidCount: items.filter((i) => i.status === 'invalid_url').length,
    unresolvedCount: items.filter((i) => i.status === 'unresolved').length,
    truncatedCount: parsed.truncatedCount,
    maxLimit: MAX_OPML_OUTLINES,
  };
}

export interface OpmlImportExecutionItemResult {
  item: OpmlImportPreviewItem;
  status: 'subscribed' | 'duplicate' | 'failed';
  error?: string;
}

export interface OpmlImportExecutionResult {
  subscribedCount: number;
  duplicateCount: number;
  failedCount: number;
  results: OpmlImportExecutionItemResult[];
  retryableFailedItems: OpmlImportPreviewItem[];
}

export async function executeOpmlImport(
  items: OpmlImportPreviewItem[],
  options?: {
    actor?: AuthUser | null;
    simulateFailChannelIds?: Set<string>;
  }
): Promise<OpmlImportExecutionResult> {
  const actor = options?.actor || authService.getCurrentUser();
  if (!actor) {
    throw new Error(lt('Sign in to import OPML subscriptions.', 'Masuk ke akun untuk mengimpor langganan OPML.'));
  }

  const readyItems = items.filter((i) => i.status === 'ready' && i.resolvedChannelId).slice(0, MAX_OPML_OUTLINES);
  const results: OpmlImportExecutionItemResult[] = [];
  const retryableFailedItems: OpmlImportPreviewItem[] = [];
  let subscribedCount = 0;
  let duplicateCount = 0;
  let failedCount = 0;

  for (const item of readyItems) {
    const channelId = item.resolvedChannelId!;
    try {
      if (options?.simulateFailChannelIds?.has(channelId)) {
        throw new Error(lt('Simulated temporary failure while writing subscription.', 'Simulasi kegagalan sementara saat menulis langganan.'));
      }
      const subId = `${actor.id}_${channelId}`;
      const existing = await dataService.getDocument('subscriptions', subId).catch(() => null);
      if (existing) {
        duplicateCount += 1;
        results.push({ item, status: 'duplicate' });
        continue;
      }

      const channel = await idbGet<ChannelDoc>('channels', channelId);
      if (!channel) {
        throw new Error(lt('Channel is no longer available.', 'Kanal sudah tidak tersedia.'));
      }

      await dataService.createDocument(
        'subscriptions',
        {
          subscriberId: actor.id,
          channelId: channel.id,
          channelTitle: channel.title,
          channelAvatar: channel.avatarUrl,
          notificationLevel: 'all',
          createdAt: new Date().toISOString(),
        },
        subId
      );
      await idbPut('channels', {
        ...channel,
        subscribersCount: (channel.subscribersCount || 0) + 1,
        updatedAt: new Date().toISOString(),
      });
      subscribedCount += 1;
      results.push({ item, status: 'subscribed' });
    } catch (err: any) {
      failedCount += 1;
      retryableFailedItems.push(item);
      results.push({
        item,
        status: 'failed',
        error: err?.message || lt('Failed to subscribe to this channel.', 'Gagal berlangganan kanal ini.'),
      });
    }
  }

  return {
    subscribedCount,
    duplicateCount,
    failedCount,
    results,
    retryableFailedItems,
  };
}
