import { getSecureRandomBytes } from '../../../infrastructure/security/csprng';
import { arrayBufferToBase64Url } from '../../../infrastructure/developer/crypto-dev-helpers';
export function generateSecretKey(bytesLen: number) {
  const b = getSecureRandomBytes(bytesLen);
  const hex = Array.from(b).map((x) => x.toString(16).padStart(2, '0')).join('');
  let bin = ''; for (const x of b) bin += String.fromCharCode(x);
  return { hex, base64: btoa(bin), base64url: arrayBufferToBase64Url(b) };
}