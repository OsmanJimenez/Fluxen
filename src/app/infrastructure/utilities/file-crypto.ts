// Binary file AES-256-GCM encryption/decryption using Web Crypto PBKDF2-SHA256.
// Envelope: [6B magic "FXENC1"][16B salt][12B iv][4B metaLen][UTF-8 JSON meta][ciphertext+tag]

const MAGIC = new TextEncoder().encode('FXENC1');

export interface EncryptedFileMetadata {
  name: string;
  type: string;
  size: number;
}

async function deriveKey(password: string, salt: Uint8Array<ArrayBuffer>): Promise<CryptoKey> {
  const baseKey = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(password),
    'PBKDF2',
    false,
    ['deriveKey'],
  );
  return crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt, iterations: 100_000, hash: 'SHA-256' },
    baseKey,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt'],
  );
}

export async function encryptBinaryFile(
  bytes: Uint8Array,
  password: string,
  meta: EncryptedFileMetadata,
): Promise<Uint8Array> {
  if (!password) throw new Error('Ingresa una contraseña para cifrar el archivo.');
  const salt = crypto.getRandomValues(new Uint8Array(new ArrayBuffer(16)));
  const iv = crypto.getRandomValues(new Uint8Array(new ArrayBuffer(12)));
  const key = await deriveKey(password, salt);

  const metaBytes = new TextEncoder().encode(JSON.stringify(meta));
  const payload = new Uint8Array(4 + metaBytes.length + bytes.length);
  new DataView(payload.buffer).setUint32(0, metaBytes.length, false);
  payload.set(metaBytes, 4);
  payload.set(bytes, 4 + metaBytes.length);

  const cipherBuf = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, payload);
  const cipher = new Uint8Array(cipherBuf);

  const out = new Uint8Array(MAGIC.length + salt.length + iv.length + cipher.length);
  out.set(MAGIC, 0);
  out.set(salt, MAGIC.length);
  out.set(iv, MAGIC.length + salt.length);
  out.set(cipher, MAGIC.length + salt.length + iv.length);
  return out;
}

export async function decryptBinaryFile(
  envelope: Uint8Array,
  password: string,
): Promise<{ bytes: Uint8Array; meta: EncryptedFileMetadata }> {
  if (!password) throw new Error('Ingresa la contraseña para descifrar.');
  if (envelope.length < MAGIC.length + 16 + 12 + 16) {
    throw new Error('Archivo cifrado inválido o truncado.');
  }
  for (let i = 0; i < MAGIC.length; i++) {
    if (envelope[i] !== MAGIC[i]) {
      throw new Error('Formato no reconocido: se esperaba un archivo .enc generado por Fluxen (FXENC1).');
    }
  }
  const salt = new Uint8Array(new ArrayBuffer(16));
  salt.set(envelope.subarray(MAGIC.length, MAGIC.length + 16));
  const iv = new Uint8Array(new ArrayBuffer(12));
  iv.set(envelope.subarray(MAGIC.length + 16, MAGIC.length + 28));
  const cipherRaw = envelope.subarray(MAGIC.length + 28);
  const cipher = new Uint8Array(new ArrayBuffer(cipherRaw.length));
  cipher.set(cipherRaw);

  const key = await deriveKey(password, salt);
  let plainBuf: ArrayBuffer;
  try {
    plainBuf = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, cipher);
  } catch {
    throw new Error('Contraseña incorrecta o archivo alterado (fallo de autenticación AES-GCM).');
  }
  const plain = new Uint8Array(plainBuf);
  const metaLen = new DataView(plain.buffer).getUint32(0, false);
  const meta = JSON.parse(new TextDecoder().decode(plain.subarray(4, 4 + metaLen))) as EncryptedFileMetadata;
  const bytes = plain.slice(4 + metaLen);
  return { bytes, meta };
}
