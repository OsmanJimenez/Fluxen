import { generateTotpCode } from '../../../infrastructure/developer/crypto-dev-helpers';
export function extractTotpSecret(input: string): string {
  const s = input.trim();
  if (s.toLowerCase().startsWith('otpauth://')) {
    try { return new URL(s).searchParams.get('secret') ?? ''; } catch { return ''; }
  }
  return s;
}
export async function computeTotp(input: string, nowMs = Date.now()) {
  const secret = extractTotpSecret(input);
  return generateTotpCode(secret, 30, 6, nowMs);
}