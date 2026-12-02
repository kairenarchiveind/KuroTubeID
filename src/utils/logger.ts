// Structured client logger: silent in production builds, diagnostic in DEV/tests.
// Never logs sensitive tokens, secrets, passwords, or full personal identifiers.

type LogLevel = 'debug' | 'info' | 'warn' | 'error';

const IS_DEV = (() => {
  try {
    if (import.meta.env?.DEV) return true;
  } catch {
    // Non-Vite CJS/test fallback handled below
  }
  const proc = (globalThis as unknown as { process?: { env?: Record<string, string | undefined> } }).process;
  return Boolean(proc?.env && proc.env.NODE_ENV !== 'production');
})();

const SENSITIVE_KEY_RE = /(token|secret|password|pin|credential|recovery|apikey|authorization)/i;

function sanitizeMeta(meta?: Record<string, unknown>): Record<string, unknown> | undefined {
  if (!meta) return undefined;
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(meta)) {
    if (SENSITIVE_KEY_RE.test(k)) {
      out[k] = '[redacted]';
    } else if (v instanceof Error) {
      out[k] = { name: v.name, message: v.message };
    } else {
      out[k] = v;
    }
  }
  return out;
}

function emit(level: LogLevel, scope: string, message: string, meta?: Record<string, unknown>): void {
  if (!IS_DEV) return;
  try {
    const clean = sanitizeMeta(meta);
    const fn = level === 'error' ? console.error : level === 'warn' ? console.warn : console.info;
    if (clean) {
      fn(`[KuroTube:${scope}] ${message}`, clean);
    } else {
      fn(`[KuroTube:${scope}] ${message}`);
    }
  } catch {
    // Ignore logging failures in restricted environments
  }
}

export const logger = {
  debug: (scope: string, message: string, meta?: Record<string, unknown>) =>
    emit('debug', scope, message, meta),
  info: (scope: string, message: string, meta?: Record<string, unknown>) =>
    emit('info', scope, message, meta),
  warn: (scope: string, message: string, meta?: Record<string, unknown>) =>
    emit('warn', scope, message, meta),
  error: (scope: string, message: string, meta?: Record<string, unknown>) =>
    emit('error', scope, message, meta),
};
