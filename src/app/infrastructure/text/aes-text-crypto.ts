import { bytesToBase64, getSecureRandomBytes } from '../security/csprng';

function base64ToBytes(b64: string): Uint8Array {
  const bin = atob(b64.trim());
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

async function deriveAesKey(password: string, salt: Uint8Array): Promise<CryptoKey> {
  const enc = new TextEncoder();
  const baseKey = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, [
    'deriveKey',
  ]);
  return crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt: salt as BufferSource, iterations: 100000, hash: 'SHA-256' },
    baseKey,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt'],
  );
}

/**
 * Encrypts UTF-8 text using AES-256-GCM with PBKDF2-SHA256 (100,000 iterations).
 * Output format: `FX1:<base64(salt16 || iv12 || ciphertext+tag)>`
 */
export async function encryptTextAesGcm(plaintext: string, password: string): Promise<string> {
  if (!password) throw new Error('Ingresa una contraseña para cifrar el texto.');
  const salt = getSecureRandomBytes(16);
  const iv = getSecureRandomBytes(12);
  const key = await deriveAesKey(password, salt);
  const cipherBuf = await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv: iv as BufferSource },
    key,
    new TextEncoder().encode(plaintext),
  );
  const cipherBytes = new Uint8Array(cipherBuf);
  const combined = new Uint8Array(16 + 12 + cipherBytes.length);
  combined.set(salt, 0);
  combined.set(iv, 16);
  combined.set(cipherBytes, 28);
  return `FX1:${bytesToBase64(combined)}`;
}

export async function decryptTextAesGcm(payload: string, password: string): Promise<string> {
  if (!password) throw new Error('Ingresa la contraseña para descifrar el mensaje.');
  const trimmed = payload.trim();
  const b64 = trimmed.startsWith('FX1:') ? trimmed.slice(4) : trimmed;
  const combined = base64ToBytes(b64);
  if (combined.length < 29) {
    throw new Error('El texto cifrado está incompleto o corrupto.');
  }
  const salt = combined.slice(0, 16);
  const iv = combined.slice(16, 28);
  const ciphertext = combined.slice(28);
  const key = await deriveAesKey(password, salt);
  try {
    const plainBuf = await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv: iv as BufferSource },
      key,
      ciphertext as BufferSource,
    );
    return new TextDecoder().decode(plainBuf);
  } catch {
    throw new Error('Contraseña incorrecta o mensaje cifrado alterado.');
  }
}
