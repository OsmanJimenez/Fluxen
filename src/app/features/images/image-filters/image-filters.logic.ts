import {
  CanvasOutputFormat,
  canvasToBlob,
  decodeImageFile,
} from '../../../infrastructure/images/canvas-io';

export type FilmLookId = 'noir' | 'warm' | 'matte' | 'cool-cinema' | 'vintage' | 'vivid' | 'faded';

export interface FilmLookPreset {
  readonly id: FilmLookId;
  readonly label: string;
  readonly description: string;
}

export const FILM_LOOK_PRESETS: readonly FilmLookPreset[] = [
  { id: 'noir', label: 'Noir', description: 'Blanco y negro de alto contraste' },
  { id: 'warm', label: 'Warm', description: 'Tonos dorados y calidez solar' },
  { id: 'matte', label: 'Matte', description: 'Negros suavizados estilo película mate' },
  { id: 'cool-cinema', label: 'Cool Cinema', description: 'Sombras frías cian/azul' },
  { id: 'vintage', label: 'Vintage', description: 'Sepia suave con desaturación' },
  { id: 'vivid', label: 'Vivid', description: 'Saturación y contraste potenciados' },
  { id: 'faded', label: 'Faded', description: 'Contraste suave lavado retro' },
];

function clamp(v: number): number {
  return Math.max(0, Math.min(255, Math.round(v)));
}

export function applyFilmLookToRgba(
  src: Uint8ClampedArray,
  look: FilmLookId,
  intensity = 1,
): Uint8ClampedArray {
  const t = Math.max(0, Math.min(1, intensity));
  const out = new Uint8ClampedArray(src.length);

  for (let i = 0; i < src.length; i += 4) {
    const r = src[i];
    const g = src[i + 1];
    const b = src[i + 2];
    let nr = r;
    let ng = g;
    let nb = b;

    switch (look) {
      case 'noir': {
        const l = 0.299 * r + 0.587 * g + 0.114 * b;
        const c = (l - 128) * 1.35 + 128;
        nr = ng = nb = c;
        break;
      }
      case 'warm':
        nr = r * 1.12 + 12;
        ng = g * 1.03 + 4;
        nb = b * 0.88 - 6;
        break;
      case 'matte':
        nr = r * 0.86 + 24;
        ng = g * 0.86 + 22;
        nb = b * 0.84 + 26;
        break;
      case 'cool-cinema':
        nr = r * 0.9;
        ng = g * 1.02 + 4;
        nb = b * 1.14 + 12;
        break;
      case 'vintage':
        nr = r * 0.393 + g * 0.769 + b * 0.189;
        ng = r * 0.349 + g * 0.686 + b * 0.168;
        nb = r * 0.272 + g * 0.534 + b * 0.131;
        break;
      case 'vivid': {
        const avg = (r + g + b) / 3;
        nr = avg + (r - avg) * 1.4;
        ng = avg + (g - avg) * 1.4;
        nb = avg + (b - avg) * 1.4;
        break;
      }
      case 'faded':
        nr = r * 0.8 + 38;
        ng = g * 0.8 + 36;
        nb = b * 0.82 + 34;
        break;
    }

    out[i] = clamp(r + (nr - r) * t);
    out[i + 1] = clamp(g + (ng - g) * t);
    out[i + 2] = clamp(b + (nb - b) * t);
    out[i + 3] = src[i + 3];
  }
  return out;
}

export async function renderFilmLookImage(
  file: File,
  look: FilmLookId,
  intensity: number,
  format: CanvasOutputFormat,
): Promise<Blob> {
  const decoded = await decodeImageFile(file);
  try {
    const canvas = document.createElement('canvas');
    canvas.width = decoded.width;
    canvas.height = decoded.height;
    const ctx = canvas.getContext('2d')!;
    ctx.drawImage(decoded.source, 0, 0);
    const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    imgData.data.set(applyFilmLookToRgba(imgData.data, look, intensity));
    ctx.putImageData(imgData, 0, 0);
    return await canvasToBlob(canvas, format, 0.92);
  } finally {
    decoded.dispose();
  }
}
