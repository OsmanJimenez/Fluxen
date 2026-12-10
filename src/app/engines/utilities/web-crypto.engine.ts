import {
  EngineAdapter,
  EngineDescriptor,
  EngineExecutionContext,
  EngineResult,
} from '../../core/models/engine.model';

export interface FileHashEntry {
  readonly fileName: string;
  readonly sizeBytes: number;
  readonly algorithm: string;
  readonly digestHex: string;
  readonly matchesExpected: boolean | null;
}

const PASSPHRASE_WORDS = [
  'aurora', 'brisa', 'cedro', 'delta', 'ebano', 'faro', 'glaciar', 'horizonte',
  'isla', 'jade', 'karma', 'lumen', 'marfil', 'nebula', 'oceano', 'prisma',
  'quasar', 'roble', 'solsticio', 'trigo', 'umbra', 'vector', 'xenon', 'zafiro',
  'alondra', 'bosque', 'cometa', 'duna', 'esfera', 'fluir', 'granito', 'helio',
];

function toBase64Url(bytes: Uint8Array): string {
  let bin = '';
  bytes.forEach((b) => (bin += String.fromCharCode(b)));
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(str: string): Uint8Array {
  const pad = str.length % 4 === 0 ? '' : '='.repeat(4 - (str.length % 4));
  const b64 = str.replace(/-/g, '+').replace(/_/g, '/') + pad;
  const bin = atob(b64);
  return Uint8Array.from(bin, (c) => c.charCodeAt(0));
}

function toHex(bytes: Uint8Array): string {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

function csprngPick(chars: string, length: number): string {
  const buf = new Uint32Array(length);
  crypto.getRandomValues(buf);
  return Array.from(buf, (n) => chars[n % chars.length]).join('');
}

async function deriveAesKey(password: string, salt: Uint8Array): Promise<CryptoKey> {
  const baseKey = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(password),
    'PBKDF2',
    false,
    ['deriveKey']
  );
  return crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt: salt.buffer as ArrayBuffer, iterations: 210_000, hash: 'SHA-256' },
    baseKey,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt']
  );
}

export async function encryptBytesAesGcm(plain: Uint8Array, password: string): Promise<Uint8Array> {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await deriveAesKey(password, salt);
  const cipher = new Uint8Array(
    await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, plain.buffer as ArrayBuffer)
  );
  const out = new Uint8Array(4 + 16 + 12 + cipher.length);
  out.set([0x46, 0x58, 0x45, 0x31], 0); // FXE1 magic
  out.set(salt, 4);
  out.set(iv, 20);
  out.set(cipher, 32);
  return out;
}

export async function decryptBytesAesGcm(envelope: Uint8Array, password: string): Promise<Uint8Array> {
  if (envelope.length < 36 || envelope[0] !== 0x46 || envelope[1] !== 0x58 || envelope[2] !== 0x45 || envelope[3] !== 0x31) {
    throw new Error('Formato cifrado no reconocido (se requiere cabecera Fluxen AES-GCM FXE1).');
  }
  const salt = envelope.slice(4, 20);
  const iv = envelope.slice(20, 32);
  const cipher = envelope.slice(32);
  const key = await deriveAesKey(password, salt);
  const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, cipher);
  return new Uint8Array(plain);
}

function decodeBase32(secret: string): Uint8Array {
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
  const clean = secret.toUpperCase().replace(/[^A-Z2-7]/g, '');
  let bits = 0;
  let value = 0;
  const out: number[] = [];
  for (const ch of clean) {
    const idx = alphabet.indexOf(ch);
    if (idx < 0) continue;
    value = (value << 5) | idx;
    bits += 5;
    if (bits >= 8) {
      out.push((value >>> (bits - 8)) & 255);
      bits -= 8;
    }
  }
  return new Uint8Array(out);
}

async function generateTotp(secretBase32: string, stepSec = 30): Promise<{ code: string; remainingSec: number }> {
  const keyBytes = decodeBase32(secretBase32 || 'JBSWY3DPEHPK3PXP');
  const nowSec = Math.floor(Date.now() / 1000);
  const counter = Math.floor(nowSec / stepSec);
  const counterBuf = new ArrayBuffer(8);
  new DataView(counterBuf).setUint32(4, counter, false);
  const key = await crypto.subtle.importKey('raw', keyBytes.buffer as ArrayBuffer, { name: 'HMAC', hash: 'SHA-1' }, false, ['sign']);
  const sig = new Uint8Array(await crypto.subtle.sign('HMAC', key, counterBuf));
  const offset = sig[sig.length - 1] & 0x0f;
  const bin = ((sig[offset] & 0x7f) << 24) | (sig[offset + 1] << 16) | (sig[offset + 2] << 8) | sig[offset + 3];
  const code = String(bin % 1_000_000).padStart(6, '0');
  return { code, remainingSec: stepSec - (nowSec % stepSec) };
}

function toPem(buf: ArrayBuffer, label: string): string {
  const b64 = btoa(String.fromCharCode(...new Uint8Array(buf)));
  const lines = b64.match(/.{1,64}/g)?.join('\n') ?? b64;
  return `-----BEGIN ${label}-----\n${lines}\n-----END ${label}-----`;
}

export async function runCryptoTextOperation(
  operationId: string,
  input: string,
  params: Readonly<Record<string, unknown>> = {}
): Promise<{ text: string; stats?: Readonly<Record<string, string | number>>; warnings?: readonly string[] }> {
  switch (operationId) {
    case 'password-generator': {
      const length = Math.min(128, Math.max(8, Number(params['length'] ?? 20)));
      const count = Math.min(20, Math.max(1, Number(params['count'] ?? 5)));
      const charset = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()-_=+[]{}';
      const list = Array.from({ length: count }, () => csprngPick(charset, length));
      return { text: list.join('\n'), stats: { Longitud: length, EntropíaAproxBits: Math.round(length * Math.log2(charset.length)) } };
    }
    case 'passphrase-generator': {
      const words = Math.min(12, Math.max(3, Number(params['words'] ?? 5)));
      const sep = String(params['separator'] ?? '-');
      const buf = new Uint32Array(words);
      crypto.getRandomValues(buf);
      const phrase = Array.from(buf, (n) => PASSPHRASE_WORDS[n % PASSPHRASE_WORDS.length]).join(sep);
      return { text: phrase, stats: { Palabras: words } };
    }
    case 'pin-generator': {
      const len = Math.min(16, Math.max(4, Number(params['length'] ?? 6)));
      return { text: csprngPick('0123456789', len), stats: { Dígitos: len } };
    }
    case 'random-string':
    case 'secret-generator': {
      const len = Math.min(128, Math.max(8, Number(params['length'] ?? 32)));
      return { text: csprngPick('abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789', len), stats: { Longitud: len } };
    }
    case 'random-hex': {
      const bytes = Math.min(128, Math.max(4, Number(params['bytes'] ?? 32)));
      return { text: toHex(crypto.getRandomValues(new Uint8Array(bytes))), stats: { Bytes: bytes } };
    }
    case 'random-base64': {
      const bytes = Math.min(128, Math.max(4, Number(params['bytes'] ?? 32)));
      return { text: toBase64Url(crypto.getRandomValues(new Uint8Array(bytes))), stats: { Bytes: bytes } };
    }
    case 'hash-generator': {
      const data = new TextEncoder().encode(input);
      const algos = ['SHA-1', 'SHA-256', 'SHA-384', 'SHA-512'];
      const lines: string[] = [];
      for (const alg of algos) {
        const d = await crypto.subtle.digest(alg, data);
        lines.push(`${alg.padEnd(8)}: ${toHex(new Uint8Array(d))}`);
      }
      return { text: lines.join('\n'), stats: { Algoritmos: algos.length } };
    }
    case 'jwt-decoder':
    case 'jwt-inspect': {
      const parts = input.trim().split('.');
      if (parts.length < 2) throw new Error('Token JWT inválido: se esperan al menos 2 segmentos separados por punto.');
      const header = JSON.parse(new TextDecoder().decode(fromBase64Url(parts[0])));
      const payload = JSON.parse(new TextDecoder().decode(fromBase64Url(parts[1])));
      const expNote = payload.exp ? `\nExpiración (exp): ${new Date(Number(payload.exp) * 1000).toISOString()} (${Date.now() > Number(payload.exp) * 1000 ? 'EXPIRADO' : 'VIGENTE'})` : '';
      return {
        text: `HEADER:\n${JSON.stringify(header, null, 2)}\n\nPAYLOAD:\n${JSON.stringify(payload, null, 2)}${expNote}\n\nFIRMA (Base64URL):\n${parts[2] ?? '(sin firma)'}`,
        warnings: ['Decodificar un JWT NO verifica su firma criptográfica ni garantiza su autenticidad.'],
      };
    }
    case 'jwt-generator': {
      const secret = String(params['secret'] ?? 'fluxen-local-secret');
      const payloadObj = input.trim() ? JSON.parse(input) : { sub: '1234567890', name: 'Fluxen User', iat: Math.floor(Date.now() / 1000) };
      const headerB64 = toBase64Url(new TextEncoder().encode(JSON.stringify({ alg: 'HS256', typ: 'JWT' })));
      const payloadB64 = toBase64Url(new TextEncoder().encode(JSON.stringify(payloadObj)));
      const signingInput = `${headerB64}.${payloadB64}`;
      const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
      const sig = new Uint8Array(await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(signingInput)));
      return { text: `${signingInput}.${toBase64Url(sig)}`, stats: { Algoritmo: 'HS256' } };
    }
    case 'totp-generator': {
      const res = await generateTotp(input.trim() || String(params['secret'] ?? 'JBSWY3DPEHPK3PXP'));
      return { text: `Código TOTP (6 dígitos): ${res.code}\nVálido durante: ${res.remainingSec} segundos`, stats: { Código: res.code, RestanteSeg: res.remainingSec } };
    }
    case 'encrypt-text': {
      const password = String(params['password'] ?? '');
      if (!password) throw new Error('Ingresa una contraseña para cifrar con AES-256-GCM.');
      const env = await encryptBytesAesGcm(new TextEncoder().encode(input), password);
      return { text: toBase64Url(env), stats: { Algoritmo: 'AES-256-GCM + PBKDF2' } };
    }
    case 'decrypt-text': {
      const password = String(params['password'] ?? '');
      if (!password) throw new Error('Ingresa la contraseña para descifrar.');
      const plain = await decryptBytesAesGcm(fromBase64Url(input.trim()), password);
      return { text: new TextDecoder().decode(plain), stats: { Estado: 'Descifrado y autenticado' } };
    }
    case 'key-pair-generator':
    case 'rsa-key-generator':
    case 'ssh-key-generator': {
      const isRsa = operationId === 'rsa-key-generator';
      const kp = isRsa
        ? await crypto.subtle.generateKey(
            { name: 'RSASSA-PKCS1-v1_5', modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: 'SHA-256' },
            true,
            ['sign', 'verify']
          )
        : await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
      const pub = await crypto.subtle.exportKey('spki', kp.publicKey);
      const priv = await crypto.subtle.exportKey('pkcs8', kp.privateKey);
      return {
        text: `${toPem(pub, 'PUBLIC KEY')}\n\n${toPem(priv, 'PRIVATE KEY')}`,
        stats: { Algoritmo: isRsa ? 'RSA-2048' : 'ECDSA P-256' },
        warnings: ['Las claves privadas se generan exclusivamente en tu navegador y nunca se guardan ni transmiten.'],
      };
    }
    default:
      throw new Error(`Operación criptográfica no soportada: ${operationId}`);
  }
}

export class WebCryptoEngine implements EngineAdapter {
  constructor(readonly descriptor: EngineDescriptor) {}

  async execute(operationId: string, context: EngineExecutionContext): Promise<EngineResult> {
    if (typeof crypto === 'undefined' || !crypto.subtle) {
      throw new Error('Web Crypto API no está disponible en este contexto (se requiere HTTPS o localhost).');
    }

    if (operationId === 'hash' || operationId === 'file-hash') {
      const { files, params, signal, onProgress } = context;
      const algorithm = String(params['algorithm'] ?? 'SHA-256');
      const expected = String(params['expectedHash'] ?? '').trim().toLowerCase();
      const entries: FileHashEntry[] = [];

      for (let i = 0; i < files.length; i++) {
        if (signal.aborted) throw new DOMException('Operación cancelada.', 'AbortError');
        const file = files[i];
        onProgress({
          mode: 'determinate',
          percent: Math.round(((i + 1) / files.length) * 100),
          stage: `Calculando ${algorithm} para ${file.name}...`,
        });

        const buffer = await file.arrayBuffer();
        const digest = await crypto.subtle.digest(algorithm, buffer);
        const hex = toHex(new Uint8Array(digest));

        entries.push({
          fileName: file.name,
          sizeBytes: file.size,
          algorithm,
          digestHex: hex,
          matchesExpected: expected ? hex === expected : null,
        });
      }

      const jsonBlob = new Blob([JSON.stringify(entries, null, 2)], {
        type: 'application/json;charset=utf-8',
      });

      return {
        outputs: [
          {
            blob: jsonBlob,
            fileName: `fluxen-hashes-${algorithm.toLowerCase()}.json`,
            mimeType: 'application/json',
            metadata: { count: entries.length, algorithm },
          },
        ],
        report: { kind: 'hashes', entries },
        summary: {
          Algoritmo: algorithm,
          'Archivos analizados': entries.length,
        },
      };
    }

    if (operationId === 'encrypt-file' || operationId === 'decrypt-file') {
      const file = context.files[0];
      if (!file) throw new Error('Selecciona un archivo para procesar.');
      const password = String(context.params['password'] ?? '');
      if (!password) throw new Error('Ingresa una contraseña para cifrar/descifrar el archivo.');
      const bytes = new Uint8Array(await file.arrayBuffer());
      const outBytes =
        operationId === 'encrypt-file'
          ? await encryptBytesAesGcm(bytes, password)
          : await decryptBytesAesGcm(bytes, password);
      const outName =
        operationId === 'encrypt-file'
          ? `${file.name}.fxenc`
          : file.name.replace(/\.fxenc$/i, '') || 'archivo-descifrado.bin';
      return {
        outputs: [
          {
            blob: new Blob([outBytes.buffer as ArrayBuffer], { type: 'application/octet-stream' }),
            fileName: outName,
            mimeType: 'application/octet-stream',
          },
        ],
        summary: { Algoritmo: 'AES-256-GCM + PBKDF2', TamañoBytes: outBytes.length },
      };
    }

    const res = await runCryptoTextOperation(operationId, String(context.params['input'] ?? ''), context.params);
    return {
      outputs: [
        {
          blob: new Blob([res.text], { type: 'text/plain;charset=utf-8' }),
          fileName: `${operationId}.txt`,
          mimeType: 'text/plain',
        },
      ],
      summary: res.stats,
      warnings: res.warnings,
      report: res,
    };
  }
}
