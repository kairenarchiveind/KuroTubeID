import { EXTRA_CATALOG_VIDEOS, INITIAL_ANIME_FEED_VIDEOS, getPlayableVideoById } from '../data/videos';
import { idbGet } from './local/indexedDb';
import {
  ChannelDoc,
  EmbedConfigOptions,
  Language,
  OEmbedResponseDto,
  SocialMetaBundleDto,
  VideoDoc,
} from '../types';
import { getActiveLanguage, lt } from '../i18n/langHelper';

export interface EmbedAccessEvaluation {
  allowed: boolean;
  code?: 'NOT_FOUND' | 'PRIVACY_RESTRICTED' | 'EMBEDS_DISABLED';
  reason?: string;
}

export function getCanonicalAppOrigin(explicitOrigin?: string): string {
  if (explicitOrigin && /^https?:\/\//i.test(explicitOrigin)) {
    return explicitOrigin.replace(/\/+$/, '');
  }
  if (typeof window !== 'undefined' && window.location?.origin && /^https?:\/\//i.test(window.location.origin)) {
    return window.location.origin.replace(/\/+$/, '');
  }
  return 'https://kurotube.app';
}

export function evaluateEmbedAccess(
  input: {
    video?: Partial<VideoDoc> | null;
    channel?: Partial<ChannelDoc> | null;
    isInPrivateVault?: boolean;
  },
  language: Language = 'en'
): EmbedAccessEvaluation {
  const { video, channel, isInPrivateVault } = input;
  const isEn = language === 'en';
  if (!video || !video.id) {
    return {
      allowed: false,
      code: 'NOT_FOUND',
      reason: lt("Video not found.", "Video tidak ditemukan.", language),
    };
  }
  if (
    video.moderationStatus === 'removed' ||
    video.moderationStatus === 'flagged' ||
    video.status === 'failed'
  ) {
    return {
      allowed: false,
      code: 'PRIVACY_RESTRICTED',
      reason: lt("This video is unavailable for embedding due to moderation status.", "Video tidak tersedia untuk disematkan karena status moderasi.", language),
    };
  }
  if (isInPrivateVault || video.visibility === 'private' || video.visibility === 'scheduled') {
    return {
      allowed: false,
      code: 'PRIVACY_RESTRICTED',
      reason: lt("Private or scheduled videos cannot be embedded or shared via embed.", "Video privat atau terjadwal tidak dapat disematkan atau dibagikan lewat embed.", language),
    };
  }
  const embedPolicyAllowed =
    video.allowEmbeds === false
      ? false
      : video.allowEmbeds === true
        ? true
        : channel?.allowEmbedsDefault !== false;

  if (!embedPolicyAllowed) {
    return {
      allowed: false,
      code: 'EMBEDS_DISABLED',
      reason: lt("The video owner has disabled embedding for this content.", "Pemilik video menonaktifkan penyematan (embed) untuk konten ini.", language),
    };
  }

  return { allowed: true };
}

export function parseTimestampParam(raw?: string | number | null): number {
  if (raw === undefined || raw === null) return 0;
  if (typeof raw === 'number') {
    return Number.isFinite(raw) ? Math.max(0, Math.floor(raw)) : 0;
  }
  const clean = String(raw).trim().toLowerCase();
  if (!clean) return 0;
  if (/^\d+$/.test(clean)) {
    return Math.max(0, parseInt(clean, 10));
  }
  // Support 1h2m30s / 2m5s / 45s
  const match = /^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s?)?$/.exec(clean);
  if (match && (match[1] || match[2] || match[3])) {
    const h = parseInt(match[1] || '0', 10);
    const m = parseInt(match[2] || '0', 10);
    const s = parseInt(match[3] || '0', 10);
    return Math.max(0, h * 3600 + m * 60 + s);
  }
  return 0;
}

function sanitizeLangToken(val?: string | null): string | undefined {
  if (!val) return undefined;
  const clean = String(val).trim();
  if (!/^[a-zA-Z0-9_-]{1,16}$/.test(clean)) return undefined;
  return clean;
}

export interface ValidatedEmbedParams {
  startSec: number;
  autoplay: boolean;
  muted: boolean;
  controls: boolean;
  audioLang?: string;
  subLang?: string;
  width: number;
  height: number;
}

export function validateEmbedOptions(
  options: Partial<EmbedConfigOptions>,
  maxDurationSec?: number
): ValidatedEmbedParams {
  let startSec = parseTimestampParam(options.startSec);
  if (typeof maxDurationSec === 'number' && maxDurationSec > 0) {
    startSec = Math.min(startSec, Math.max(0, Math.floor(maxDurationSec - 1)));
  }

  const autoplay = Boolean(options.autoplay);
  // Global rule: autoplay MUST force muted = true (never autoplay with sound)
  const muted = autoplay ? true : Boolean(options.muted);
  const controls = options.controls === undefined ? true : Boolean(options.controls);

  const width = Math.max(280, Math.min(1920, Math.round(Number(options.width) || 640)));
  const height = Math.max(180, Math.min(1080, Math.round(Number(options.height) || 360)));

  return {
    startSec,
    autoplay,
    muted,
    controls,
    audioLang: sanitizeLangToken(options.audioLang),
    subLang: sanitizeLangToken(options.subLang),
    width,
    height,
  };
}

export function parseEmbedSearchParams(search: string, maxDurationSec?: number): ValidatedEmbedParams {
  const qs = new URLSearchParams(search.startsWith('?') ? search : `?${search}`);
  const autoplay = qs.get('autoplay') === '1' || qs.get('autoplay') === 'true';
  const mutedParam = qs.get('muted') === '1' || qs.get('muted') === 'true';
  const controlsParam = qs.get('controls');
  const controls = controlsParam === '0' || controlsParam === 'false' ? false : true;
  const startRaw = qs.get('start') ?? qs.get('t') ?? '0';

  return validateEmbedOptions(
    {
      startSec: parseTimestampParam(startRaw),
      autoplay,
      muted: autoplay ? true : mutedParam,
      controls,
      audioLang: qs.get('audio') || undefined,
      subLang: qs.get('sub') || undefined,
    },
    maxDurationSec
  );
}

export function buildWatchShareUrl(params: {
  videoId: string;
  startSec?: number;
  baseOrigin?: string;
}): string {
  const origin = getCanonicalAppOrigin(params.baseOrigin);
  const cleanId = encodeURIComponent(params.videoId);
  const sec = Math.max(0, Math.floor(Number(params.startSec) || 0));
  const suffix = sec > 0 ? `?t=${sec}` : '';
  return `${origin}/#/watch/${cleanId}${suffix}`;
}

export function buildCanonicalWatchUrl(videoId: string, startSec?: number, baseOrigin?: string): string {
  return buildWatchShareUrl({ videoId, startSec, baseOrigin });
}

export function buildEmbedUrl(options: EmbedConfigOptions, baseOrigin?: string): string {
  const origin = getCanonicalAppOrigin(baseOrigin);
  const validated = validateEmbedOptions(options);
  const params = new URLSearchParams();
  if (validated.startSec > 0) params.set('start', String(validated.startSec));
  if (validated.autoplay) {
    params.set('autoplay', '1');
    params.set('muted', '1');
  } else if (validated.muted) {
    params.set('muted', '1');
  }
  if (!validated.controls) params.set('controls', '0');
  if (validated.audioLang) params.set('audio', validated.audioLang);
  if (validated.subLang) params.set('sub', validated.subLang);

  const q = params.toString();
  return `${origin}/#/embed/${encodeURIComponent(options.videoId)}${q ? `?${q}` : ''}`;
}

function escapeHtmlAttr(value: string): string {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function buildEmbedIframeHtml(
  options: EmbedConfigOptions & { title?: string },
  baseOrigin?: string
): string {
  const validated = validateEmbedOptions(options);
  const src = buildEmbedUrl(options, baseOrigin);
  const safeTitle = escapeHtmlAttr(options.title || 'KuroTube Video Player');
  return `<iframe width="${validated.width}" height="${validated.height}" src="${escapeHtmlAttr(src)}" title="${safeTitle}" frameborder="0" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
}

export function extractSafeKuroTubeVideoId(
  rawUrl: string,
  allowedOrigins?: string[]
): { valid: boolean; videoId?: string; startSec?: number; reason?: string } {
  const trimmed = String(rawUrl || '').trim();
  if (!trimmed || /^(\/\/|javascript:|data:|vbscript:|file:)/i.test(trimmed)) {
    return { valid: false, reason: 'URL target tidak aman.' };
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return { valid: false, reason: 'Format URL tidak valid.' };
  }

  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    return { valid: false, reason: 'Protokol URL harus HTTP atau HTTPS.' };
  }

  const host = parsed.hostname.toLowerCase();
  const dynamicOriginHost = (() => {
    try {
      return new URL(getCanonicalAppOrigin()).hostname.toLowerCase();
    } catch {
      return '';
    }
  })();

  const defaultAllowed = new Set(['kurotube.app', 'www.kurotube.app', 'localhost', '127.0.0.1']);
  if (dynamicOriginHost) defaultAllowed.add(dynamicOriginHost);
  (allowedOrigins || []).forEach((h) => defaultAllowed.add(h.toLowerCase()));

  if (!defaultAllowed.has(host)) {
    return {
      valid: false,
      reason: `Host '${host}' bukan domain kanonik KuroTube (mencegah open-redirect).`,
    };
  }

  // Check hash route '#/watch/id?t=10' OR pathname '/watch/id' OR '/embed/id'
  const hashClean = parsed.hash.replace(/^#/, '');
  const candidateRoute = hashClean || `${parsed.pathname}${parsed.search}`;
  const m = /^\/?(?:watch|embed)\/([a-zA-Z0-9_-]{2,80})(?:\?(.*))?$/.exec(candidateRoute);
  if (!m) {
    return { valid: false, reason: 'URL tidak merujuk ke video atau embed KuroTube yang valid.' };
  }

  const queryStr = m[2] || parsed.search.replace(/^\?/, '');
  const qs = new URLSearchParams(queryStr);
  const startSec = parseTimestampParam(qs.get('t') ?? qs.get('start'));

  return { valid: true, videoId: m[1], startSec };
}

async function resolveVideoAndChannel(videoId: string): Promise<{
  video: Partial<VideoDoc> | null;
  channel: Partial<ChannelDoc> | null;
}> {
  const dbVideo = await idbGet<VideoDoc>('videos', videoId).catch(() => null);
  if (dbVideo) {
    const channel = dbVideo.channelId
      ? await idbGet<ChannelDoc>('channels', dbVideo.channelId).catch(() => null)
      : null;
    return { video: dbVideo, channel };
  }
  const feedMatch = INITIAL_ANIME_FEED_VIDEOS.find((v) => v.id === videoId);
  const hasCatalogMatch = Boolean(feedMatch || EXTRA_CATALOG_VIDEOS[videoId]);
  const catalogMatch = hasCatalogMatch
    ? getPlayableVideoById(videoId, getActiveLanguage())
    : undefined;
  if (catalogMatch) {
    return {
      video: {
        id: catalogMatch.id,
        title: catalogMatch.title,
        description: (catalogMatch as any).description || catalogMatch.title,
        channelId: catalogMatch.channelId || 'demo_channel',
        channelName: catalogMatch.channelName,
        channelHandle: catalogMatch.channelHandle,
        thumbnailUrl: catalogMatch.thumbnailUrl,
        duration: catalogMatch.durationSeconds || 120,
        visibility: catalogMatch.visibility || 'public',
        moderationStatus: catalogMatch.moderationStatus || 'approved',
        allowEmbeds: catalogMatch.allowEmbeds,
        status: 'ready',
      },
      channel: null,
    };
  }
  return { video: null, channel: null };
}

export async function handleOEmbedRequest(input: {
  url: string;
  maxwidth?: number;
  maxheight?: number;
  baseOrigin?: string;
}): Promise<{ status: number; body: OEmbedResponseDto | { error: string; code: string } }> {
  const urlCheck = extractSafeKuroTubeVideoId(input.url);
  if (!urlCheck.valid || !urlCheck.videoId) {
    return {
      status: 400,
      body: { code: 'INVALID_OEMBED_URL', error: urlCheck.reason || 'URL tidak valid.' },
    };
  }

  const { video, channel } = await resolveVideoAndChannel(urlCheck.videoId);
  const access = evaluateEmbedAccess({ video, channel });
  if (!access.allowed || !video) {
    return {
      status: access.code === 'NOT_FOUND' ? 404 : 403,
      body: {
        code: access.code || 'EMBEDS_DISABLED',
        error: access.reason || 'Embed tidak tersedia untuk video ini.',
      },
    };
  }

  const origin = getCanonicalAppOrigin(input.baseOrigin);
  const targetWidth = Math.max(280, Math.min(1280, Number(input.maxwidth) || 640));
  const isShort = video.type === 'short';
  const ratio = isShort ? 16 / 9 : 9 / 16;
  const computedHeight = Math.min(
    Math.max(180, Number(input.maxheight) || 1080),
    Math.round(targetWidth * ratio)
  );
  const handleSlug = (channel?.handle || video.channelHandle || '').replace(/^@+/, '');
  const authorUrl = handleSlug
    ? `${origin}/#/channel/${encodeURIComponent(video.channelId || handleSlug)}`
    : `${origin}/#/channel/${encodeURIComponent(video.channelId || '')}`;

  const canonicalUrl = buildWatchShareUrl({
    videoId: video.id!,
    startSec: urlCheck.startSec,
    baseOrigin: origin,
  });

  return {
    status: 200,
    body: {
      type: 'video',
      version: '1.0',
      title: String(video.title || 'KuroTube Video'),
      author_name: String(video.channelName || channel?.title || 'KuroTube Creator'),
      author_url: authorUrl,
      provider_name: 'KuroTube',
      provider_url: origin,
      cache_age: 3600,
      thumbnail_url: String(video.thumbnailUrl || `${origin}/favicon.ico`),
      thumbnail_width: 1280,
      thumbnail_height: 720,
      width: targetWidth,
      height: computedHeight,
      html: buildEmbedIframeHtml(
        {
          videoId: video.id!,
          startSec: urlCheck.startSec,
          width: targetWidth,
          height: computedHeight,
          title: video.title,
        },
        origin
      ),
      canonical_url: canonicalUrl,
    },
  };
}

export async function generateSocialMetaBundle(
  videoId: string,
  baseOrigin?: string
): Promise<SocialMetaBundleDto> {
  const origin = getCanonicalAppOrigin(baseOrigin);
  const { video, channel } = await resolveVideoAndChannel(videoId);
  const access = evaluateEmbedAccess({ video, channel });

  if (!access.allowed || !video) {
    return {
      videoId,
      canonicalUrl: `${origin}/`,
      embedUrl: '',
      title: 'KuroTube — Konten Terbatas',
      description: 'Video ini bersifat privat atau tidak tersedia untuk pratinjau publik.',
      imageUrl: '',
      siteName: 'KuroTube',
      twitterCard: 'summary_large_image',
      metaTagsHtml: `<meta property="og:title" content="KuroTube" />\n<meta name="robots" content="noindex, nofollow" />`,
      crawlerLimitationNote:
        'SPA klien / Android WebView statis tidak mencegat permintaan HTTP GET crawler eksternal (WhatsApp/X/Discord) secara otomatis. Untuk rendering link preview oleh bot eksternal tanpa JavaScript, arahkan rewrite Firebase Hosting /watch/* ke Cloud Function SSR metadata.',
    };
  }

  const canonicalUrl = buildWatchShareUrl({ videoId, baseOrigin: origin });
  const embedUrl = buildEmbedUrl({ videoId, controls: true }, origin);
  const title = String(video.title || 'KuroTube').slice(0, 140);
  const description = String(video.description || `${title} — ${video.channelName || 'KuroTube'}`)
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 200);
  const imageUrl = String(video.thumbnailUrl || '');

  const lines = [
    `<link rel="canonical" href="${escapeHtmlAttr(canonicalUrl)}" />`,
    `<meta property="og:site_name" content="KuroTube" />`,
    `<meta property="og:type" content="video.other" />`,
    `<meta property="og:title" content="${escapeHtmlAttr(title)}" />`,
    `<meta property="og:description" content="${escapeHtmlAttr(description)}" />`,
    `<meta property="og:url" content="${escapeHtmlAttr(canonicalUrl)}" />`,
    imageUrl ? `<meta property="og:image" content="${escapeHtmlAttr(imageUrl)}" />` : '',
    `<meta property="og:video:url" content="${escapeHtmlAttr(embedUrl)}" />`,
    `<meta property="og:video:width" content="640" />`,
    `<meta property="og:video:height" content="360" />`,
    `<meta name="twitter:card" content="player" />`,
    `<meta name="twitter:title" content="${escapeHtmlAttr(title)}" />`,
    `<meta name="twitter:description" content="${escapeHtmlAttr(description)}" />`,
    imageUrl ? `<meta name="twitter:image" content="${escapeHtmlAttr(imageUrl)}" />` : '',
    `<meta name="twitter:player" content="${escapeHtmlAttr(embedUrl)}" />`,
    `<meta name="twitter:player:width" content="640" />`,
    `<meta name="twitter:player:height" content="360" />`,
  ].filter(Boolean);

  return {
    videoId,
    canonicalUrl,
    embedUrl,
    title,
    description,
    imageUrl,
    siteName: 'KuroTube',
    twitterCard: 'player',
    metaTagsHtml: lines.join('\n'),
    crawlerLimitationNote:
      'Metadata Open Graph & Twitter/X ini dihasilkan terstruktur dan aman (escaped). Catatan lingkungan: pada mode SPA lokal / Android WebView tanpa server SSR atau Firebase Hosting rewrite, bot crawler eksternal tidak mengeksekusi JS sehingga tag perlu disajikan via endpoint server/Cloud Function saat di-deploy.',
  };
}
