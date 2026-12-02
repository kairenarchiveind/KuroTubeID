export interface TimestampMatch {
  raw: string;
  seconds: number;
  index: number;
}

export function parseTimestampToSec(raw: string): number | null {
  const clean = (raw || '').trim();
  const parts = clean.split(':').map((p) => Number(p));
  if (parts.length < 2 || parts.length > 3 || parts.some((n) => !Number.isInteger(n) || n < 0)) {
    return null;
  }
  if (parts.length === 2) {
    const [m, s] = parts;
    if (s >= 60) return null;
    return m * 60 + s;
  }
  const [h, m, s] = parts;
  if (m >= 60 || s >= 60) return null;
  return h * 3600 + m * 60 + s;
}

export function formatTimestampSec(seconds: number): string {
  const total = Math.max(0, Math.floor(Number.isFinite(seconds) ? seconds : 0));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  if (h > 0) {
    return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function extractTimestamps(text: string): TimestampMatch[] {
  const input = String(text || '');
  const regex = /\b(?:\d{1,2}:)?\d{1,2}:\d{2}\b/g;
  const matches: TimestampMatch[] = [];
  let m: RegExpExecArray | null;
  while ((m = regex.exec(input)) !== null) {
    const raw = m[0];
    const sec = parseTimestampToSec(raw);
    if (sec !== null) {
      matches.push({ raw, seconds: sec, index: m.index });
    }
  }
  return matches;
}

export function parseDescriptionChapters(
  description?: string | null
): Array<{ title: string; startSec: number }> {
  if (!description) return [];
  const lines = String(description).split(/\r?\n/);
  const seen = new Set<number>();
  const chapters: Array<{ title: string; startSec: number }> = [];

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    const match = /^(?:[-•*]\s*)?\[?((?:\d{1,2}:)?\d{1,2}:\d{2})\]?\s*[-–—:]?\s*(.+)$/.exec(trimmed);
    if (!match) continue;
    const sec = parseTimestampToSec(match[1]);
    const title = (match[2] || '').trim().slice(0, 80);
    if (sec === null || !title || seen.has(sec)) continue;
    seen.add(sec);
    chapters.push({ title, startSec: sec });
  }

  return chapters.sort((a, b) => a.startSec - b.startSec);
}

export function escapeHtml(raw: string): string {
  return String(raw || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function sanitizeMarkdownUrl(rawUrl: string): string | null {
  const trimmed = (rawUrl || '').trim();
  if (!trimmed) return null;
  if (trimmed.startsWith('/') || trimmed.startsWith('#')) return trimmed;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function sanitizePlainText(raw: string, maxLength = 4000): string {
  return String(raw || '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLength);
}

function renderInlineSafeMarkdown(escapedLine: string): string {
  // 1. Inline code (`code`) — preserve first via placeholders
  const codeTokens: string[] = [];
  let out = escapedLine.replace(/`([^`\n]+)`/g, (_m, code) => {
    const idx = codeTokens.length;
    codeTokens.push(`<code>${code}</code>`);
    return `\u0001CODE${idx}\u0001`;
  });

  // 2. Markdown links [label](url)
  out = out.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_m, label, urlRaw) => {
    const unescapedUrl = urlRaw
      .replace(/&amp;/g, '&')
      .replace(/&#39;/g, "'")
      .replace(/&quot;/g, '"');
    const safeUrl = sanitizeMarkdownUrl(unescapedUrl);
    if (!safeUrl) return label;
    return `<a href="${escapeHtml(safeUrl)}" target="_blank" rel="noopener noreferrer nofollow">${label}</a>`;
  });

  // 3. Bold (**text**) & Italic (*text*)
  out = out.replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<em>$2</em>');

  // 4. Timestamp chips (01:23 or 1:02:03)
  out = out.replace(/\b((?:\d{1,2}:)?\d{1,2}:\d{2})\b/g, (full) => {
    const sec = parseTimestampToSec(full);
    if (sec === null) return full;
    return `<button type="button" data-sfx="navigation" data-kuro-ts="${sec}" class="inline-block px-1 py-0.5 rounded bg-[#2596be]/20 text-[#38bdf8] hover:underline font-mono font-bold cursor-pointer mx-0.5">${full}</button>`;
  });

  // 5. Restore inline code placeholders
  out = out.replace(/\u0001CODE(\d+)\u0001/g, (_m, idxStr) => codeTokens[Number(idxStr)] || '');

  return out;
}

export function renderSafeMarkdownToHtml(markdown: string): string {
  const safeInput = sanitizePlainText(markdown, 8000);
  if (!safeInput) return '';

  const lines = safeInput.split(/\r?\n/);
  const blocks: string[] = [];
  let inList = false;

  const closeList = () => {
    if (inList) {
      blocks.push('</ul>');
      inList = false;
    }
  };

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (!trimmed) {
      closeList();
      continue;
    }

    const escaped = escapeHtml(trimmed);

    if (/^###\s+/.test(trimmed)) {
      closeList();
      blocks.push(`<h4 class="font-bold text-white mt-1">${renderInlineSafeMarkdown(escaped.replace(/^###\s+/, ''))}</h4>`);
    } else if (/^##\s+/.test(trimmed)) {
      closeList();
      blocks.push(`<h3 class="font-extrabold text-white mt-1">${renderInlineSafeMarkdown(escaped.replace(/^##\s+/, ''))}</h3>`);
    } else if (/^#\s+/.test(trimmed)) {
      closeList();
      blocks.push(`<h2 class="font-black text-white mt-1">${renderInlineSafeMarkdown(escaped.replace(/^#\s+/, ''))}</h2>`);
    } else if (/^[-*]\s+/.test(trimmed)) {
      if (!inList) {
        blocks.push('<ul class="list-disc pl-4 space-y-0.5">');
        inList = true;
      }
      blocks.push(`<li>${renderInlineSafeMarkdown(escaped.replace(/^[-*]\s+/, ''))}</li>`);
    } else if (/^&gt;\s+/.test(escaped)) {
      closeList();
      blocks.push(
        `<blockquote class="border-l-2 border-[#38bdf8] pl-2 text-slate-300 italic">${renderInlineSafeMarkdown(escaped.replace(/^&gt;\s+/, ''))}</blockquote>`
      );
    } else {
      closeList();
      blocks.push(`<p>${renderInlineSafeMarkdown(escaped)}</p>`);
    }
  }

  closeList();
  return blocks.join('');
}
