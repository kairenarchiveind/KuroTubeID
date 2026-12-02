import { MoodId } from '../types';
import { lt } from '../i18n/langHelper';

export interface ParsedDeviceInfo {
  browser: string;
  os: string;
  deviceName: string;
}

export function parseUserAgentInfo(uaInput?: string): ParsedDeviceInfo {
  const ua =
    uaInput ||
    (typeof navigator !== 'undefined' ? navigator.userAgent : 'KuroTube Client');

  let browser = 'Browser';
  if (/Edg\//i.test(ua)) browser = 'Microsoft Edge';
  else if (/OPR\/|Opera/i.test(ua)) browser = 'Opera';
  else if (/Firefox\//i.test(ua)) browser = 'Firefox';
  else if (/SamsungBrowser/i.test(ua)) browser = 'Samsung Internet';
  else if (/wv\)/i.test(ua) || /KuroTube/i.test(ua)) browser = 'KuroTube WebView';
  else if (/Chrome\//i.test(ua)) browser = 'Chrome';
  else if (/Safari\//i.test(ua)) browser = 'Safari';

  let os = 'Web OS';
  if (/Android/i.test(ua)) {
    const match = ua.match(/Android\s([\d.]+)/i);
    os = match ? `Android ${match[1]}` : 'Android';
  } else if (/iPhone|iPad|iPod/i.test(ua)) {
    os = /iPad/i.test(ua) ? 'iPadOS' : 'iOS';
  } else if (/Windows/i.test(ua)) os = 'Windows';
  else if (/Mac OS X|Macintosh/i.test(ua)) os = 'macOS';
  else if (/Linux/i.test(ua)) os = 'Linux';

  let deviceName = 'Perangkat Web';
  if (/Android/i.test(ua)) {
    const modelMatch = ua.match(/;\s*([^;)]+?)\s*Build\//i);
    deviceName = modelMatch?.[1]?.trim() || 'Perangkat Android';
  } else if (/iPhone/i.test(ua)) deviceName = 'iPhone';
  else if (/iPad/i.test(ua)) deviceName = 'iPad';
  else if (/Windows/i.test(ua)) deviceName = 'PC Windows';
  else if (/Mac OS X|Macintosh/i.test(ua)) deviceName = 'Mac';
  else if (/Linux/i.test(ua)) deviceName = 'Desktop Linux';

  return { browser, os, deviceName };
}

export function getApproximateLocationLabel(): string {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    if (!tz) return 'Zona Waktu Lokal';
    const city = tz.split('/').pop()?.replace(/_/g, ' ') || tz;
    return `${city} (${tz})`;
  } catch {
    return 'Zona Waktu Lokal';
  }
}

export function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export function hexToBytes(hex: string): Uint8Array {
  const clean = hex.replace(/[^0-9a-f]/gi, '');
  const len = Math.floor(clean.length / 2);
  const out = new Uint8Array(len);
  for (let i = 0; i < len; i += 1) {
    out[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

function randomBytes(length: number): Uint8Array {
  const bytes = new Uint8Array(length);
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < length; i += 1) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }
  return bytes;
}

const BASE32_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';

export function base32Encode(bytes: Uint8Array): string {
  let bits = 0;
  let value = 0;
  let output = '';
  for (let i = 0; i < bytes.length; i += 1) {
    value = (value << 8) | bytes[i];
    bits += 8;
    while (bits >= 5) {
      output += BASE32_ALPHABET[(value >>> (bits - 5)) & 31];
      bits -= 5;
    }
  }
  if (bits > 0) {
    output += BASE32_ALPHABET[(value << (5 - bits)) & 31];
  }
  return output;
}

export function base32Decode(input: string): Uint8Array {
  const clean = input.toUpperCase().replace(/=+$/g, '').replace(/[^A-Z2-7]/g, '');
  let bits = 0;
  let value = 0;
  const out: number[] = [];
  for (let i = 0; i < clean.length; i += 1) {
    const idx = BASE32_ALPHABET.indexOf(clean[i]);
    if (idx === -1) continue;
    value = (value << 5) | idx;
    bits += 5;
    if (bits >= 8) {
      out.push((value >>> (bits - 8)) & 0xff);
      bits -= 8;
    }
  }
  return new Uint8Array(out);
}

export function generateBase32Secret(byteLen = 20): string {
  return base32Encode(randomBytes(byteLen));
}

// Pure synchronous RFC 2104 / RFC 3174 HMAC-SHA1 for 100% WebView + Node test compatibility
function sha1Bytes(message: Uint8Array): Uint8Array {
  const ml = message.length * 8;
  const paddedLen = Math.ceil((message.length + 9) / 64) * 64;
  const padded = new Uint8Array(paddedLen);
  padded.set(message);
  padded[message.length] = 0x80;
  const view = new DataView(padded.buffer);
  view.setUint32(paddedLen - 8, Math.floor(ml / 0x100000000), false);
  view.setUint32(paddedLen - 4, ml >>> 0, false);

  let h0 = 0x67452301;
  let h1 = 0xefcdab89;
  let h2 = 0x98badcfe;
  let h3 = 0x10325476;
  let h4 = 0xc3d2e1f0;
  const w = new Uint32Array(80);

  const rotl = (n: number, bits: number) => ((n << bits) | (n >>> (32 - bits))) >>> 0;

  for (let chunk = 0; chunk < paddedLen; chunk += 64) {
    for (let i = 0; i < 16; i += 1) {
      w[i] = view.getUint32(chunk + i * 4, false);
    }
    for (let i = 16; i < 80; i += 1) {
      w[i] = rotl(w[i - 3] ^ w[i - 8] ^ w[i - 14] ^ w[i - 16], 1);
    }

    let a = h0;
    let b = h1;
    let c = h2;
    let d = h3;
    let e = h4;

    for (let i = 0; i < 80; i += 1) {
      let f = 0;
      let k = 0;
      if (i < 20) {
        f = (b & c) | (~b & d);
        k = 0x5a827999;
      } else if (i < 40) {
        f = b ^ c ^ d;
        k = 0x6ed9eba1;
      } else if (i < 60) {
        f = (b & c) | (b & d) | (c & d);
        k = 0x8f1bbcdc;
      } else {
        f = b ^ c ^ d;
        k = 0xca62c1d6;
      }
      const temp = (rotl(a, 5) + f + e + k + w[i]) >>> 0;
      e = d;
      d = c;
      c = rotl(b, 30);
      b = a;
      a = temp;
    }

    h0 = (h0 + a) >>> 0;
    h1 = (h1 + b) >>> 0;
    h2 = (h2 + c) >>> 0;
    h3 = (h3 + d) >>> 0;
    h4 = (h4 + e) >>> 0;
  }

  const out = new Uint8Array(20);
  const outView = new DataView(out.buffer);
  outView.setUint32(0, h0, false);
  outView.setUint32(4, h1, false);
  outView.setUint32(8, h2, false);
  outView.setUint32(12, h3, false);
  outView.setUint32(16, h4, false);
  return out;
}

function hmacSha1(key: Uint8Array, msg: Uint8Array): Uint8Array {
  const blockSize = 64;
  const k = key.length > blockSize ? sha1Bytes(key) : key;
  const normalizedKey = new Uint8Array(blockSize);
  normalizedKey.set(k);

  const oKeyPad = new Uint8Array(blockSize);
  const iKeyPad = new Uint8Array(blockSize);
  for (let i = 0; i < blockSize; i += 1) {
    oKeyPad[i] = normalizedKey[i] ^ 0x5c;
    iKeyPad[i] = normalizedKey[i] ^ 0x36;
  }

  const innerInput = new Uint8Array(blockSize + msg.length);
  innerInput.set(iKeyPad);
  innerInput.set(msg, blockSize);
  const innerHash = sha1Bytes(innerInput);

  const outerInput = new Uint8Array(blockSize + innerHash.length);
  outerInput.set(oKeyPad);
  outerInput.set(innerHash, blockSize);
  return sha1Bytes(outerInput);
}

export function generateHotp(secretBase32: string, counter: number, digits = 6): string {
  const key = base32Decode(secretBase32);
  const counterBytes = new Uint8Array(8);
  const high = Math.floor(counter / 0x100000000);
  const low = counter >>> 0;
  const view = new DataView(counterBytes.buffer);
  view.setUint32(0, high, false);
  view.setUint32(4, low, false);

  const digest = hmacSha1(key, counterBytes);
  const offset = digest[digest.length - 1] & 0x0f;
  const codeInt =
    ((digest[offset] & 0x7f) << 24) |
    ((digest[offset + 1] & 0xff) << 16) |
    ((digest[offset + 2] & 0xff) << 8) |
    (digest[offset + 3] & 0xff);
  const mod = 10 ** digits;
  return String(codeInt % mod).padStart(digits, '0');
}

export function getTotpStep(nowMs = Date.now(), periodSec = 30): number {
  return Math.floor(nowMs / 1000 / periodSec);
}

export function generateTotp(secretBase32: string, nowMs = Date.now(), periodSec = 30): string {
  return generateHotp(secretBase32, getTotpStep(nowMs, periodSec), 6);
}

export function verifyTotpCode(params: {
  secretBase32: string;
  code: string;
  nowMs?: number;
  lastUsedStep?: number;
  periodSec?: number;
}): { valid: boolean; matchedStep?: number; replayed?: boolean } {
  const cleanCode = params.code.replace(/\s+/g, '');
  if (!/^\d{6}$/.test(cleanCode)) {
    return { valid: false };
  }
  const periodSec = params.periodSec ?? 30;
  const currentStep = getTotpStep(params.nowMs ?? Date.now(), periodSec);
  for (const delta of [-1, 0, 1]) {
    const candidateStep = currentStep + delta;
    if (candidateStep < 0) continue;
    const expected = generateHotp(params.secretBase32, candidateStep, 6);
    if (expected === cleanCode) {
      if (typeof params.lastUsedStep === 'number' && candidateStep <= params.lastUsedStep) {
        return { valid: false, matchedStep: candidateStep, replayed: true };
      }
      return { valid: true, matchedStep: candidateStep };
    }
  }
  return { valid: false };
}

// Pure synchronous SHA-256 (FIPS 180-4) for WebView + Node test parity
const SHA256_K = new Uint32Array([
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
  0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
  0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
  0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
  0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
  0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
  0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
]);

export function sha256Bytes(message: Uint8Array): Uint8Array {
  const rotr = (n: number, bits: number) => ((n >>> bits) | (n << (32 - bits))) >>> 0;
  const ml = message.length * 8;
  const paddedLen = Math.ceil((message.length + 9) / 64) * 64;
  const padded = new Uint8Array(paddedLen);
  padded.set(message);
  padded[message.length] = 0x80;
  const view = new DataView(padded.buffer);
  view.setUint32(paddedLen - 8, Math.floor(ml / 0x100000000), false);
  view.setUint32(paddedLen - 4, ml >>> 0, false);

  let h0 = 0x6a09e667;
  let h1 = 0xbb67ae85;
  let h2 = 0x3c6ef372;
  let h3 = 0xa54ff53a;
  let h4 = 0x510e527f;
  let h5 = 0x9b05688c;
  let h6 = 0x1f83d9ab;
  let h7 = 0x5be0cd19;

  const w = new Uint32Array(64);
  for (let chunk = 0; chunk < paddedLen; chunk += 64) {
    for (let i = 0; i < 16; i += 1) {
      w[i] = view.getUint32(chunk + i * 4, false);
    }
    for (let i = 16; i < 64; i += 1) {
      const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
      const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
    }

    let a = h0;
    let b = h1;
    let c = h2;
    let d = h3;
    let e = h4;
    let f = h5;
    let g = h6;
    let h = h7;

    for (let i = 0; i < 64; i += 1) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const temp1 = (h + S1 + ch + SHA256_K[i] + w[i]) >>> 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) >>> 0;

      h = g;
      g = f;
      f = e;
      e = (d + temp1) >>> 0;
      d = c;
      c = b;
      b = a;
      a = (temp1 + temp2) >>> 0;
    }

    h0 = (h0 + a) >>> 0;
    h1 = (h1 + b) >>> 0;
    h2 = (h2 + c) >>> 0;
    h3 = (h3 + d) >>> 0;
    h4 = (h4 + e) >>> 0;
    h5 = (h5 + f) >>> 0;
    h6 = (h6 + g) >>> 0;
    h7 = (h7 + h) >>> 0;
  }

  const out = new Uint8Array(32);
  const outView = new DataView(out.buffer);
  outView.setUint32(0, h0, false);
  outView.setUint32(4, h1, false);
  outView.setUint32(8, h2, false);
  outView.setUint32(12, h3, false);
  outView.setUint32(16, h4, false);
  outView.setUint32(20, h5, false);
  outView.setUint32(24, h6, false);
  outView.setUint32(28, h7, false);
  return out;
}

export function hmacSha256Bytes(key: Uint8Array, msg: Uint8Array): Uint8Array {
  const blockSize = 64;
  const k = key.length > blockSize ? sha256Bytes(key) : key;
  const normalizedKey = new Uint8Array(blockSize);
  normalizedKey.set(k);

  const oKeyPad = new Uint8Array(blockSize);
  const iKeyPad = new Uint8Array(blockSize);
  for (let i = 0; i < blockSize; i += 1) {
    oKeyPad[i] = normalizedKey[i] ^ 0x5c;
    iKeyPad[i] = normalizedKey[i] ^ 0x36;
  }

  const innerInput = new Uint8Array(blockSize + msg.length);
  innerInput.set(iKeyPad);
  innerInput.set(msg, blockSize);
  const innerHash = sha256Bytes(innerInput);

  const outerInput = new Uint8Array(blockSize + innerHash.length);
  outerInput.set(oKeyPad);
  outerInput.set(innerHash, blockSize);
  return sha256Bytes(outerInput);
}

export async function hmacSha256Hex(secret: string, payload: string): Promise<string> {
  const enc = new TextEncoder();
  const keyBytes = enc.encode(secret);
  const msgBytes = enc.encode(payload);
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    try {
      const cryptoKey = await crypto.subtle.importKey(
        'raw',
        keyBytes as unknown as BufferSource,
        { name: 'HMAC', hash: 'SHA-256' },
        false,
        ['sign']
      );
      const sig = await crypto.subtle.sign('HMAC', cryptoKey, msgBytes as unknown as BufferSource);
      return bytesToHex(new Uint8Array(sig));
    } catch {
      // Fall through to pure synchronous HMAC-SHA256
    }
  }
  return bytesToHex(hmacSha256Bytes(keyBytes, msgBytes));
}

export function constantTimeEqualHex(a: string, b: string): boolean {
  const cleanA = String(a || '').trim().toLowerCase();
  const cleanB = String(b || '').trim().toLowerCase();
  if (!cleanA || cleanA.length !== cleanB.length) return false;
  let diff = 0;
  for (let i = 0; i < cleanA.length; i += 1) {
    diff |= cleanA.charCodeAt(i) ^ cleanB.charCodeAt(i);
  }
  return diff === 0;
}

export async function buildWebhookSignatureHeader(params: {
  secret: string;
  payloadJson: string;
  timestampSec?: number;
}): Promise<{ header: string; timestampSec: number; signatureHex: string }> {
  const timestampSec = params.timestampSec ?? Math.floor(Date.now() / 1000);
  const signedInput = `${timestampSec}.${params.payloadJson}`;
  const signatureHex = await hmacSha256Hex(params.secret, signedInput);
  return {
    header: `t=${timestampSec},v1=${signatureHex}`,
    timestampSec,
    signatureHex,
  };
}

export async function verifyWebhookSignatureHeader(params: {
  secret: string;
  payloadJson: string;
  signatureHeader: string;
  nowSec?: number;
  toleranceSec?: number;
}): Promise<{ valid: boolean; reason?: string; timestampSec?: number }> {
  const parts = String(params.signatureHeader || '')
    .split(',')
    .map((p) => p.trim())
    .filter(Boolean);
  let tPart = '';
  let v1Part = '';
  for (const part of parts) {
    if (part.startsWith('t=')) tPart = part.slice(2);
    else if (part.startsWith('v1=')) v1Part = part.slice(3);
  }
  const timestampSec = Number(tPart);
  if (!Number.isFinite(timestampSec) || timestampSec <= 0 || !v1Part) {
    return { valid: false, reason: 'malformed_header' };
  }
  const nowSec = params.nowSec ?? Math.floor(Date.now() / 1000);
  const toleranceSec = params.toleranceSec ?? 300;
  if (Math.abs(nowSec - timestampSec) > toleranceSec) {
    return { valid: false, reason: 'timestamp_out_of_window', timestampSec };
  }
  const expected = await hmacSha256Hex(params.secret, `${timestampSec}.${params.payloadJson}`);
  if (!constantTimeEqualHex(expected, v1Part)) {
    return { valid: false, reason: 'signature_mismatch', timestampSec };
  }
  return { valid: true, timestampSec };
}

export async function sha256Hex(input: string): Promise<string> {
  const encoded = new TextEncoder().encode(input);
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const digest = await crypto.subtle.digest('SHA-256', encoded);
    return bytesToHex(new Uint8Array(digest));
  }
  return bytesToHex(sha256Bytes(encoded));
}

async function deriveAesKey(uid: string, saltHex: string): Promise<CryptoKey> {
  const passphrase = `kurotube_vault_v1:${uid}`;
  const baseKey = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(passphrase),
    { name: 'PBKDF2' },
    false,
    ['deriveKey']
  );
  return crypto.subtle.deriveKey(
    {
      name: 'PBKDF2',
      salt: hexToBytes(saltHex) as unknown as BufferSource,
      iterations: 100000,
      hash: 'SHA-256',
    },
    baseKey,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt']
  );
}

export async function encryptTotpSecret(
  secretBase32: string,
  uid: string
): Promise<{ verifierKey: string; ivHex: string; saltHex: string }> {
  const saltBytes = randomBytes(16);
  const ivBytes = randomBytes(12);
  const saltHex = bytesToHex(saltBytes);
  const ivHex = bytesToHex(ivBytes);

  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const aesKey = await deriveAesKey(uid, saltHex);
    const cipherBuf = await crypto.subtle.encrypt(
      { name: 'AES-GCM', iv: ivBytes as unknown as BufferSource },
      aesKey,
      new TextEncoder().encode(secretBase32)
    );
    return {
      verifierKey: `gcm1:${bytesToHex(new Uint8Array(cipherBuf))}`,
      ivHex,
      saltHex,
    };
  }

  // Fallback XOR stream derived from SHA1 when WebCrypto Subtle is absent
  const maskSeed = new TextEncoder().encode(`${uid}:${saltHex}:${ivHex}`);
  const mask = sha1Bytes(maskSeed);
  const raw = new TextEncoder().encode(secretBase32);
  const xored = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i += 1) {
    xored[i] = raw[i] ^ mask[i % mask.length];
  }
  return {
    verifierKey: `fb1:${bytesToHex(xored)}`,
    ivHex,
    saltHex,
  };
}

export async function decryptTotpSecret(params: {
  verifierKey: string;
  ivHex: string;
  saltHex: string;
  uid: string;
}): Promise<string> {
  if (params.verifierKey.startsWith('gcm1:')) {
    const cipherBytes = hexToBytes(params.verifierKey.slice(5));
    const ivBytes = hexToBytes(params.ivHex);
    const aesKey = await deriveAesKey(params.uid, params.saltHex);
    const plainBuf = await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv: ivBytes as unknown as BufferSource },
      aesKey,
      cipherBytes as unknown as BufferSource
    );
    return new TextDecoder().decode(plainBuf);
  }

  if (params.verifierKey.startsWith('fb1:')) {
    const xored = hexToBytes(params.verifierKey.slice(4));
    const maskSeed = new TextEncoder().encode(`${params.uid}:${params.saltHex}:${params.ivHex}`);
    const mask = sha1Bytes(maskSeed);
    const plain = new Uint8Array(xored.length);
    for (let i = 0; i < xored.length; i += 1) {
      plain[i] = xored[i] ^ mask[i % mask.length];
    }
    return new TextDecoder().decode(plain);
  }

  throw new Error(lt('Unrecognized encrypted TOTP key format.', 'Format kunci TOTP terenkripsi tidak dikenali.'));
}

const RECOVERY_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

export function generateRecoveryCodesPlaintext(count = 10): string[] {
  const codes: string[] = [];
  for (let i = 0; i < count; i += 1) {
    const bytes = randomBytes(8);
    let part1 = '';
    let part2 = '';
    for (let j = 0; j < 4; j += 1) {
      part1 += RECOVERY_CHARS[bytes[j] % RECOVERY_CHARS.length];
      part2 += RECOVERY_CHARS[bytes[j + 4] % RECOVERY_CHARS.length];
    }
    codes.push(`${part1}-${part2}`);
  }
  return codes;
}

export function normalizeRecoveryCode(code: string): string {
  return code.toUpperCase().replace(/[^A-Z0-9]/g, '');
}

export async function hashRecoveryCode(code: string, uid: string): Promise<string> {
  const normalized = normalizeRecoveryCode(code);
  return sha256Hex(`kurotube_rc_v1:${uid}:${normalized}`);
}

export async function hashAppLockPin(pin: string, saltHex: string): Promise<string> {
  const cleanPin = pin.trim();
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const key = await crypto.subtle.importKey(
      'raw',
      new TextEncoder().encode(`kuro_pin_v1:${cleanPin}`),
      { name: 'PBKDF2' },
      false,
      ['deriveBits']
    );
    const bits = await crypto.subtle.deriveBits(
      {
        name: 'PBKDF2',
        salt: hexToBytes(saltHex) as unknown as BufferSource,
        iterations: 100000,
        hash: 'SHA-256',
      },
      key,
      256
    );
    return bytesToHex(new Uint8Array(bits));
  }
  return sha256Hex(`kuro_pin_v1:${saltHex}:${cleanPin}`);
}

export function generateRandomHex(bytesLength = 16): string {
  return bytesToHex(randomBytes(bytesLength));
}

export function isValidAppMoodList(moods: unknown): moods is MoodId[] {
  return Array.isArray(moods);
}
