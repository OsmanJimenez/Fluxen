import { getSecureRandomInt } from '../../../infrastructure/security/csprng';
export const DEFAULT_NANO_ALPHABET = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ_abcdefghijklmnopqrstuvwxyz-';
export function generateNanoIds(length = 21, count = 5, alphabet = DEFAULT_NANO_ALPHABET): string[] {
  const chars = alphabet || DEFAULT_NANO_ALPHABET;
  const len = Math.max(4, Math.min(128, Math.floor(length)));
  const n = Math.max(1, Math.min(50, Math.floor(count)));
  return Array.from({ length: n }, () => Array.from({ length: len }, () => chars[getSecureRandomInt(chars.length)]).join(''));
}