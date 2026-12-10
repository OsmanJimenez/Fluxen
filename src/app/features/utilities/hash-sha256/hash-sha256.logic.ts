export type DigestAlg = 'SHA-256' | 'SHA-512' | 'SHA-1';
export async function computeDigestHex(data: Uint8Array, alg: DigestAlg = 'SHA-256'): Promise<string> {
  const buf = await crypto.subtle.digest(alg, data as Uint8Array<ArrayBuffer>);
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
}