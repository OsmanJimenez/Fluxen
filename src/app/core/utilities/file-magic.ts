import { DetectedFileInfo } from '../models/format.model';

interface MagicRule {
  readonly formatId: string;
  readonly mime: string;
  readonly label: string;
  readonly match: (bytes: Uint8Array, textHead: string) => boolean;
}

function startsWithBytes(bytes: Uint8Array, sig: readonly number[], offset = 0): boolean {
  if (bytes.length < offset + sig.length) return false;
  for (let i = 0; i < sig.length; i++) {
    if (bytes[offset + i] !== sig[i]) return false;
  }
  return true;
}

function asciiAt(bytes: Uint8Array, offset: number, length: number): string {
  if (bytes.length < offset + length) return '';
  let out = '';
  for (let i = 0; i < length; i++) {
    out += String.fromCharCode(bytes[offset + i]);
  }
  return out;
}

const MAGIC_RULES: readonly MagicRule[] = [
  {
    formatId: 'png',
    mime: 'image/png',
    label: 'PNG Image (89 50 4E 47)',
    match: (b) => startsWithBytes(b, [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
  },
  {
    formatId: 'jpg',
    mime: 'image/jpeg',
    label: 'JPEG Image (FF D8 FF)',
    match: (b) => startsWithBytes(b, [0xff, 0xd8, 0xff]),
  },
  {
    formatId: 'webp',
    mime: 'image/webp',
    label: 'WebP Image (RIFF...WEBP)',
    match: (b) => asciiAt(b, 0, 4) === 'RIFF' && asciiAt(b, 8, 4) === 'WEBP',
  },
  {
    formatId: 'gif',
    mime: 'image/gif',
    label: 'GIF Image (GIF87a/GIF89a)',
    match: (b) => asciiAt(b, 0, 6) === 'GIF87a' || asciiAt(b, 0, 6) === 'GIF89a',
  },
  {
    formatId: 'bmp',
    mime: 'image/bmp',
    label: 'BMP Image (42 4D)',
    match: (b) => startsWithBytes(b, [0x42, 0x4d]),
  },
  {
    formatId: 'pdf',
    mime: 'application/pdf',
    label: 'PDF Document (%PDF-)',
    match: (b) => asciiAt(b, 0, 5) === '%PDF-',
  },
  {
    formatId: 'wav',
    mime: 'audio/wav',
    label: 'WAVE Audio (RIFF...WAVE)',
    match: (b) => asciiAt(b, 0, 4) === 'RIFF' && asciiAt(b, 8, 4) === 'WAVE',
  },
  {
    formatId: 'flac',
    mime: 'audio/flac',
    label: 'FLAC Audio (fLaC)',
    match: (b) => asciiAt(b, 0, 4) === 'fLaC',
  },
  {
    formatId: 'ogg',
    mime: 'audio/ogg',
    label: 'Ogg Container (OggS)',
    match: (b) => asciiAt(b, 0, 4) === 'OggS',
  },
  {
    formatId: 'mp3',
    mime: 'audio/mpeg',
    label: 'MP3 Audio (ID3 / MPEG frame)',
    match: (b) =>
      asciiAt(b, 0, 3) === 'ID3' ||
      (b.length >= 2 && b[0] === 0xff && (b[1] & 0xe0) === 0xe0),
  },
  {
    formatId: 'mp4',
    mime: 'video/mp4',
    label: 'ISO Base Media / MP4 (ftyp)',
    match: (b) => asciiAt(b, 4, 4) === 'ftyp',
  },
  {
    formatId: 'webm',
    mime: 'video/webm',
    label: 'EBML / WebM / Matroska (1A 45 DF A3)',
    match: (b) => startsWithBytes(b, [0x1a, 0x45, 0xdf, 0xa3]),
  },
  {
    formatId: 'zip',
    mime: 'application/zip',
    label: 'ZIP Archive / OOXML Container (PK..)',
    match: (b) =>
      startsWithBytes(b, [0x50, 0x4b, 0x03, 0x04]) ||
      startsWithBytes(b, [0x50, 0x4b, 0x05, 0x06]),
  },
  {
    formatId: 'svg',
    mime: 'image/svg+xml',
    label: 'SVG Vector Graphic',
    match: (_b, head) => /^\s*(<\?xml[\s\S]*?\?>\s*)?<svg[\s>]/i.test(head),
  },
  {
    formatId: 'json',
    mime: 'application/json',
    label: 'JSON Text Data',
    match: (_b, head) => {
      const trimmed = head.trim();
      return trimmed.startsWith('{') || trimmed.startsWith('[');
    },
  },
];

const OOXML_EXTENSIONS = new Set(['docx', 'xlsx', 'pptx']);

export function getFileExtension(fileName: string): string {
  const idx = fileName.lastIndexOf('.');
  if (idx < 0 || idx === fileName.length - 1) return '';
  return fileName.slice(idx + 1).toLowerCase();
}

export function normalizeExtensionToFormatId(ext: string): string {
  if (ext === 'jpeg') return 'jpg';
  if (ext === 'mkv') return 'webm';
  if (ext === 'mov' || ext === 'm4v') return 'mp4';
  if (ext === 'm4a') return 'm4a';
  return ext;
}

export function bytesToHex(bytes: Uint8Array, limit = 16): string {
  const slice = bytes.slice(0, limit);
  return Array.from(slice)
    .map((b) => b.toString(16).padStart(2, '0').toUpperCase())
    .join(' ');
}

export async function inspectFileMagic(file: File): Promise<DetectedFileInfo> {
  const headBuffer = await file.slice(0, 512).arrayBuffer();
  const bytes = new Uint8Array(headBuffer);
  const textHead = new TextDecoder('utf-8', { fatal: false }).decode(bytes);
  const ext = getFileExtension(file.name);
  const headerHex = bytesToHex(bytes, 16);

  let detectedFormatId = '';
  let detectedMime = file.type || 'application/octet-stream';
  let detectedSignature = 'Sin firma binaria conocida';

  for (const rule of MAGIC_RULES) {
    if (rule.match(bytes, textHead)) {
      detectedFormatId = rule.formatId;
      detectedMime = rule.mime;
      detectedSignature = rule.label;
      break;
    }
  }

  // Refine ZIP-based OOXML formats (DOCX, XLSX, PPTX)
  if (detectedFormatId === 'zip' && OOXML_EXTENSIONS.has(ext)) {
    detectedFormatId = ext;
    detectedSignature = `OOXML (${ext.toUpperCase()}) sobre contenedor ZIP (PK..)`;
    if (ext === 'docx') {
      detectedMime = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
    } else if (ext === 'xlsx') {
      detectedMime = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
    } else if (ext === 'pptx') {
      detectedMime = 'application/vnd.openxmlformats-officedocument.presentationml.presentation';
    }
  }

  // Refine M4A / MOV / MKV container subtypes
  if (detectedFormatId === 'mp4' && ext === 'm4a') {
    detectedFormatId = 'm4a';
    detectedMime = 'audio/mp4';
  } else if (detectedFormatId === 'mp4' && ext === 'mov') {
    detectedFormatId = 'mov';
    detectedMime = 'video/quicktime';
  } else if (detectedFormatId === 'webm' && ext === 'mkv') {
    detectedFormatId = 'mkv';
    detectedMime = 'video/x-matroska';
  }

  // Refine plain CSV/TXT when no binary magic matched
  if (!detectedFormatId) {
    if (ext === 'csv') {
      detectedFormatId = 'csv';
      detectedMime = 'text/csv';
      detectedSignature = 'Texto delimitado (CSV)';
    } else if (ext === 'txt' || ext === 'md') {
      detectedFormatId = 'txt';
      detectedMime = 'text/plain';
      detectedSignature = 'Texto plano';
    } else {
      detectedFormatId = normalizeExtensionToFormatId(ext) || 'binary';
    }
  }

  const normalizedExt = normalizeExtensionToFormatId(ext);
  const extensionMismatch =
    Boolean(ext) &&
    detectedFormatId !== 'binary' &&
    normalizedExt !== detectedFormatId &&
    !(detectedFormatId === 'zip' && OOXML_EXTENSIONS.has(ext)) &&
    !(detectedFormatId === 'mp4' && (ext === 'mov' || ext === 'm4a' || ext === 'm4v')) &&
    !(detectedFormatId === 'webm' && ext === 'mkv');

  return {
    file,
    extension: ext,
    declaredMime: file.type || 'desconocido',
    detectedFormatId,
    detectedMime,
    detectedSignature,
    extensionMismatch,
    sizeBytes: file.size,
    headerHex,
  };
}

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  const units = ['KB', 'MB', 'GB', 'TB'];
  let value = bytes / 1024;
  let unitIdx = 0;
  while (value >= 1024 && unitIdx < units.length - 1) {
    value /= 1024;
    unitIdx++;
  }
  return `${value.toFixed(value >= 100 ? 0 : value >= 10 ? 1 : 2)} ${units[unitIdx]}`;
}

export function replaceFileExtension(fileName: string, newExt: string): string {
  const cleanExt = newExt.replace(/^\./, '').toLowerCase();
  const base = fileName.includes('.') ? fileName.slice(0, fileName.lastIndexOf('.')) : fileName;
  return `${sanitizeFileName(base)}.${cleanExt}`;
}

export function sanitizeFileName(name: string): string {
  const cleaned = name
    .replace(/[<>:"/\\|?*\x00-\x1f]/g, '_')
    .replace(/\.{2,}/g, '.')
    .trim();
  return cleaned || 'archivo';
}

export function isSafeArchivePath(entryPath: string): boolean {
  if (!entryPath) return false;
  const normalized = entryPath.replace(/\\/g, '/');
  if (normalized.startsWith('/') || /^[a-zA-Z]:/.test(normalized)) return false;
  const segments = normalized.split('/');
  return !segments.some((seg) => seg === '..');
}

