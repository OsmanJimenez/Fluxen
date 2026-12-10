import { getSecureRandomInt } from '../../../infrastructure/security/csprng';
export function generateRandomStrings(length: number, count: number, charset: string): string[] {
  const chars = charset || 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  const len = Math.max(1, Math.min(256, Math.floor(length)));
  const n = Math.max(1, Math.min(50, Math.floor(count)));
  return Array.from({ length: n }, () => Array.from({ length: len }, () => chars[getSecureRandomInt(chars.length)]).join(''));
}