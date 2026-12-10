// Developer crypto & standards helpers: PEM export, Web Crypto RSA/ECDSA/Ed25519, JWT, TOTP (RFC 6238), SemVer.
import { base32Decode } from './encoding-helpers';

export function arrayBufferToBase64Url(buf: ArrayBuffer | Uint8Array): string {
  const bytes = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function base64UrlToBytes(str: string): Uint8Array {
  const pad = str.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - (str.length % 4)) % 4);
  const bin = atob(pad);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

export function toPem(buf: ArrayBuffer, label: string): string {
  const bytes = new Uint8Array(buf);
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  const b64 = btoa(bin).match(/.{1,64}/g)?.join('\n') ?? '';
  return `-----BEGIN ${label}-----\n${b64}\n-----END ${label}-----`;
}

export async function generateRsaPemPair(modulusLength: 2048 | 3072 | 4096 = 2048) {
  const kp = await crypto.subtle.generateKey(
    { name: 'RSASSA-PKCS1-v1_5', modulusLength, publicExponent: new Uint8Array([1, 0, 1]), hash: 'SHA-256' },
    true,
    ['sign', 'verify'],
  );
  const spki = await crypto.subtle.exportKey('spki', kp.publicKey);
  const pkcs8 = await crypto.subtle.exportKey('pkcs8', kp.privateKey);
  return { publicPem: toPem(spki, 'PUBLIC KEY'), privatePem: toPem(pkcs8, 'PRIVATE KEY') };
}

export async function generateEcdsaKeyPair(namedCurve: 'P-256' | 'P-384' = 'P-256') {
  const kp = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve }, true, ['sign', 'verify']);
  const spki = await crypto.subtle.exportKey('spki', kp.publicKey);
  const pkcs8 = await crypto.subtle.exportKey('pkcs8', kp.privateKey);
  const jwk = await crypto.subtle.exportKey('jwk', kp.publicKey);
  return { publicPem: toPem(spki, 'PUBLIC KEY'), privatePem: toPem(pkcs8, 'PRIVATE KEY'), publicJwk: JSON.stringify(jwk, null, 2) };
}

export async function signJwtHs256(header: Record<string, unknown>, payload: Record<string, unknown>, secret: string): Promise<string> {
  const enc = new TextEncoder();
  const h = arrayBufferToBase64Url(enc.encode(JSON.stringify({ alg: 'HS256', typ: 'JWT', ...header })));
  const p = arrayBufferToBase64Url(enc.encode(JSON.stringify(payload)));
  const signingInput = `${h}.${p}`;
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(signingInput));
  return `${signingInput}.${arrayBufferToBase64Url(sig)}`;
}

export function decodeJwtUnverified(token: string) {
  const parts = token.trim().split('.');
  if (parts.length < 2) throw new Error('JWT inválido: se esperan 3 segmentos separados por punto.');
  const dec = new TextDecoder();
  const header = JSON.parse(dec.decode(base64UrlToBytes(parts[0]))) as Record<string, unknown>;
  const payload = JSON.parse(dec.decode(base64UrlToBytes(parts[1]))) as Record<string, unknown>;
  const exp = typeof payload['exp'] === 'number' ? new Date(payload['exp'] * 1000).toISOString() : null;
  const expired = typeof payload['exp'] === 'number' ? payload['exp'] * 1000 < Date.now() : null;
  return { header, payload, signature: parts[2] ?? '', exp, expired };
}

export async function generateTotpCode(secretBase32: string, period = 30, digits = 6, nowMs = Date.now()): Promise<{ code: string; remainingSec: number }> {
  const keyBytes = base32Decode(secretBase32);
  const keyBuf = new Uint8Array(new ArrayBuffer(keyBytes.length));
  keyBuf.set(keyBytes);
  const counter = Math.floor(nowMs / 1000 / period);
  const counterBuf = new ArrayBuffer(8);
  const view = new DataView(counterBuf);
  view.setUint32(0, Math.floor(counter / 0x100000000), false);
  view.setUint32(4, counter >>> 0, false);
  const hmacKey = await crypto.subtle.importKey('raw', keyBuf, { name: 'HMAC', hash: 'SHA-1' }, false, ['sign']);
  const hmac = new Uint8Array(await crypto.subtle.sign('HMAC', hmacKey, counterBuf));
  const offset = hmac[hmac.length - 1] & 0x0f;
  const binary = ((hmac[offset] & 0x7f) << 24) | ((hmac[offset + 1] & 0xff) << 16) | ((hmac[offset + 2] & 0xff) << 8) | (hmac[offset + 3] & 0xff);
  const code = String(binary % Math.pow(10, digits)).padStart(digits, '0');
  const remainingSec = period - (Math.floor(nowMs / 1000) % period);
  return { code, remainingSec };
}

export interface ParsedSemVer { major: number; minor: number; patch: number; prerelease: string; build: string; }

export function parseSemVer(raw: string): ParsedSemVer | null {
  const m = raw.trim().replace(/^v/i, '').match(/^(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z.-]+))?(?:\+([0-9A-Za-z.-]+))?$/);
  if (!m) return null;
  return { major: Number(m[1]), minor: Number(m[2]), patch: Number(m[3]), prerelease: m[4] ?? '', build: m[5] ?? '' };
}

export function compareSemVer(a: ParsedSemVer, b: ParsedSemVer): number {
  if (a.major !== b.major) return a.major - b.major;
  if (a.minor !== b.minor) return a.minor - b.minor;
  if (a.patch !== b.patch) return a.patch - b.patch;
  if (a.prerelease === b.prerelease) return 0;
  if (!a.prerelease) return 1;
  if (!b.prerelease) return -1;
  return a.prerelease < b.prerelease ? -1 : 1;
}
