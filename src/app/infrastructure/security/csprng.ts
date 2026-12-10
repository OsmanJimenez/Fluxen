/**
 * Cryptographically secure random utilities using Web Crypto API (`crypto.getRandomValues`).
 * Uses rejection sampling for uniform integer generation without modulo bias.
 */

export function getSecureRandomBytes(byteLength: number): Uint8Array {
  const safeLen = Math.max(0, Math.min(4096, Math.floor(byteLength)));
  const buf = new Uint8Array(safeLen);
  if (safeLen > 0) {
    crypto.getRandomValues(buf);
  }
  return buf;
}

export function getSecureRandomInt(maxExclusive: number): number {
  if (!Number.isInteger(maxExclusive) || maxExclusive <= 0) {
    throw new RangeError('maxExclusive must be a positive integer.');
  }
  if (maxExclusive === 1) return 0;

  const maxUint32 = 0x100000000;
  const limit = maxUint32 - (maxUint32 % maxExclusive);
  const sample = new Uint32Array(1);

  while (true) {
    crypto.getRandomValues(sample);
    if (sample[0] < limit) {
      return sample[0] % maxExclusive;
    }
  }
}

export function secureRandomInt(minInclusive: number, maxInclusive: number): number {
  const lo = Math.min(Math.trunc(minInclusive), Math.trunc(maxInclusive));
  const hi = Math.max(Math.trunc(minInclusive), Math.trunc(maxInclusive));
  return lo + getSecureRandomInt(hi - lo + 1);
}

export function shuffleSecure<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = getSecureRandomInt(i + 1);
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

export function bytesToHex(bytes: Uint8Array, uppercase = false): string {
  let out = '';
  for (let i = 0; i < bytes.length; i++) {
    out += bytes[i].toString(16).padStart(2, '0');
  }
  return uppercase ? out.toUpperCase() : out;
}

export function bytesToBase64(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

export function bytesToBase64Url(bytes: Uint8Array): string {
  return bytesToBase64(bytes).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

export function calculateEntropyBits(length: number, poolSize: number): number {
  if (length <= 0 || poolSize <= 1) return 0;
  return Math.round(length * Math.log2(poolSize) * 10) / 10;
}

export type StrengthLevel = 'Débil' | 'Moderada' | 'Fuerte' | 'Muy fuerte';

export function classifyEntropyStrength(bits: number): {
  label: StrengthLevel;
  tone: 'error' | 'warning' | 'info' | 'success';
} {
  if (bits < 40) return { label: 'Débil', tone: 'error' };
  if (bits < 64) return { label: 'Moderada', tone: 'warning' };
  if (bits < 96) return { label: 'Fuerte', tone: 'info' };
  return { label: 'Muy fuerte', tone: 'success' };
}
