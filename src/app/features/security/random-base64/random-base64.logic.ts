import {
  bytesToBase64,
  bytesToBase64Url,
  bytesToHex,
  getSecureRandomBytes,
} from '../../../infrastructure/security/csprng';

export interface RandomKeyEntry {
  readonly byteLength: number;
  readonly bitLength: number;
  readonly base64: string;
  readonly base64Url: string;
  readonly hex: string;
}

export function generateRandomKeyBatch(byteLength: number, count: number): RandomKeyEntry[] {
  const safeBytes = Math.max(4, Math.min(256, Math.floor(byteLength)));
  const safeCount = Math.max(1, Math.min(20, Math.floor(count)));
  const results: RandomKeyEntry[] = [];

  for (let i = 0; i < safeCount; i++) {
    const bytes = getSecureRandomBytes(safeBytes);
    results.push({
      byteLength: safeBytes,
      bitLength: safeBytes * 8,
      base64: bytesToBase64(bytes),
      base64Url: bytesToBase64Url(bytes),
      hex: bytesToHex(bytes, false),
    });
  }

  return results;
}
