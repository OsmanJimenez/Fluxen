export function clampByte(v: number): number {
  return v < 0 ? 0 : v > 255 ? 255 : Math.round(v);
}

function parseHexRgb(hex: string): [number, number, number] {
  const c = hex.replace('#', '').trim();
  const full = c.length === 3 ? c.split('').map((x) => x + x).join('') : c.padEnd(6, '0').slice(0, 6);
  const n = parseInt(full, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function convolve3x3(
  src: Uint8ClampedArray,
  width: number,
  height: number,
  kernel: readonly number[],
  bias = 0
): Uint8ClampedArray {
  const dst = new Uint8ClampedArray(src.length);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      let r = bias;
      let g = bias;
      let b = bias;
      for (let ky = -1; ky <= 1; ky++) {
        const sy = Math.min(height - 1, Math.max(0, y + ky));
        for (let kx = -1; kx <= 1; kx++) {
          const sx = Math.min(width - 1, Math.max(0, x + kx));
          const w = kernel[(ky + 1) * 3 + (kx + 1)];
          const idx = (sy * width + sx) * 4;
          r += src[idx] * w;
          g += src[idx + 1] * w;
          b += src[idx + 2] * w;
        }
      }
      const out = (y * width + x) * 4;
      dst[out] = clampByte(r);
      dst[out + 1] = clampByte(g);
      dst[out + 2] = clampByte(b);
      dst[out + 3] = src[out + 3];
    }
  }
  return dst;
}

export const PIXEL_EFFECT_IDS = new Set([
  'grayscale-image',
  'sepia-filter',
  'invert-image',
  'duotone-generator',
  'posterize-image',
  'threshold-image',
  'solarize-image',
  'gamma-correction',
  'hue-shift',
  'colorize-image',
  'image-color-blindness',
  'emboss-image',
  'edge-detection',
  'sharpen-image',
  'photo-to-sketch',
  'vignette-effect',
  'film-grain',
  'halftone-generator',
  'pixel-art-maker',
  'image-pixelate',
  'image-redact',
  'remove-white-background',
  'remove-background',
  'green-screen-remover',
  'signature-extractor',
  'blur-image',
  'image-filters',
  'image-effects',
]);

export function applyPixelEffect(
  data: Uint8ClampedArray,
  width: number,
  height: number,
  operationId: string,
  params: Readonly<Record<string, unknown>> = {}
): Uint8ClampedArray {
  const out = new Uint8ClampedArray(data);

  switch (operationId) {
    case 'grayscale-image': {
      for (let i = 0; i < out.length; i += 4) {
        const y = Math.round(0.2126 * out[i] + 0.7152 * out[i + 1] + 0.0722 * out[i + 2]);
        out[i] = out[i + 1] = out[i + 2] = y;
      }
      return out;
    }
    case 'sepia-filter': {
      for (let i = 0; i < out.length; i += 4) {
        const r = out[i], g = out[i + 1], b = out[i + 2];
        out[i] = clampByte(r * 0.393 + g * 0.769 + b * 0.189);
        out[i + 1] = clampByte(r * 0.349 + g * 0.686 + b * 0.168);
        out[i + 2] = clampByte(r * 0.272 + g * 0.534 + b * 0.131);
      }
      return out;
    }
    case 'invert-image': {
      for (let i = 0; i < out.length; i += 4) {
        out[i] = 255 - out[i];
        out[i + 1] = 255 - out[i + 1];
        out[i + 2] = 255 - out[i + 2];
      }
      return out;
    }
    case 'duotone-generator': {
      const [dr, dg, db] = parseHexRgb(String(params['darkColor'] ?? '#1e1b4b'));
      const [lr, lg, lb] = parseHexRgb(String(params['lightColor'] ?? '#38bdf8'));
      for (let i = 0; i < out.length; i += 4) {
        const t = (0.2126 * out[i] + 0.7152 * out[i + 1] + 0.0722 * out[i + 2]) / 255;
        out[i] = clampByte(dr + (lr - dr) * t);
        out[i + 1] = clampByte(dg + (lg - dg) * t);
        out[i + 2] = clampByte(db + (lb - db) * t);
      }
      return out;
    }
    case 'posterize-image': {
      const levels = Math.max(2, Math.min(16, Number(params['levels'] ?? 4)));
      const step = 255 / (levels - 1);
      for (let i = 0; i < out.length; i += 4) {
        out[i] = clampByte(Math.round(out[i] / step) * step);
        out[i + 1] = clampByte(Math.round(out[i + 1] / step) * step);
        out[i + 2] = clampByte(Math.round(out[i + 2] / step) * step);
      }
      return out;
    }
    case 'threshold-image': {
      const th = Number(params['threshold'] ?? 128);
      for (let i = 0; i < out.length; i += 4) {
        const lum = 0.2126 * out[i] + 0.7152 * out[i + 1] + 0.0722 * out[i + 2];
        const v = lum >= th ? 255 : 0;
        out[i] = out[i + 1] = out[i + 2] = v;
      }
      return out;
    }
    case 'solarize-image': {
      const th = Number(params['threshold'] ?? 128);
      for (let i = 0; i < out.length; i += 4) {
        if (out[i] > th) out[i] = 255 - out[i];
        if (out[i + 1] > th) out[i + 1] = 255 - out[i + 1];
        if (out[i + 2] > th) out[i + 2] = 255 - out[i + 2];
      }
      return out;
    }
    case 'gamma-correction': {
      const gamma = Math.max(0.1, Math.min(5, Number(params['gamma'] ?? 1.4)));
      const inv = 1 / gamma;
      for (let i = 0; i < out.length; i += 4) {
        out[i] = clampByte(255 * Math.pow(out[i] / 255, inv));
        out[i + 1] = clampByte(255 * Math.pow(out[i + 1] / 255, inv));
        out[i + 2] = clampByte(255 * Math.pow(out[i + 2] / 255, inv));
      }
      return out;
    }
    case 'hue-shift': {
      const deg = ((Number(params['degrees'] ?? 90) % 360) + 360) % 360;
      const rad = (deg * Math.PI) / 180;
      const cos = Math.cos(rad);
      const sin = Math.sin(rad);
      const lumR = 0.213, lumG = 0.715, lumB = 0.072;
      for (let i = 0; i < out.length; i += 4) {
        const r = out[i], g = out[i + 1], b = out[i + 2];
        out[i] = clampByte(
          r * (lumR + cos * (1 - lumR) + sin * -lumR) +
          g * (lumG + cos * -lumG + sin * -lumG) +
          b * (lumB + cos * -lumB + sin * (1 - lumB))
        );
        out[i + 1] = clampByte(
          r * (lumR + cos * -lumR + sin * 0.143) +
          g * (lumG + cos * (1 - lumG) + sin * 0.14) +
          b * (lumB + cos * -lumB + sin * -0.283)
        );
        out[i + 2] = clampByte(
          r * (lumR + cos * -lumR + sin * -(1 - lumR)) +
          g * (lumG + cos * -lumG + sin * lumG) +
          b * (lumB + cos * (1 - lumB) + sin * lumB)
        );
      }
      return out;
    }
    case 'colorize-image': {
      const [tr, tg, tb] = parseHexRgb(String(params['tintColor'] ?? '#2563eb'));
      const strength = Math.max(0, Math.min(1, Number(params['intensity'] ?? 60) / 100));
      for (let i = 0; i < out.length; i += 4) {
        const lum = (0.2126 * out[i] + 0.7152 * out[i + 1] + 0.0722 * out[i + 2]) / 255;
        out[i] = clampByte(out[i] * (1 - strength) + tr * lum * strength);
        out[i + 1] = clampByte(out[i + 1] * (1 - strength) + tg * lum * strength);
        out[i + 2] = clampByte(out[i + 2] * (1 - strength) + tb * lum * strength);
      }
      return out;
    }
    case 'image-color-blindness': {
      const mode = String(params['mode'] ?? 'deuteranopia');
      for (let i = 0; i < out.length; i += 4) {
        const r = out[i], g = out[i + 1], b = out[i + 2];
        if (mode === 'protanopia') {
          out[i] = clampByte(0.567 * r + 0.433 * g);
          out[i + 1] = clampByte(0.558 * r + 0.442 * g);
          out[i + 2] = clampByte(0.242 * g + 0.758 * b);
        } else if (mode === 'tritanopia') {
          out[i] = clampByte(0.95 * r + 0.05 * g);
          out[i + 1] = clampByte(0.433 * g + 0.567 * b);
          out[i + 2] = clampByte(0.475 * g + 0.525 * b);
        } else {
          out[i] = clampByte(0.625 * r + 0.375 * g);
          out[i + 1] = clampByte(0.7 * r + 0.3 * g);
          out[i + 2] = clampByte(0.3 * g + 0.7 * b);
        }
      }
      return out;
    }
    case 'emboss-image':
      return convolve3x3(out, width, height, [-2, -1, 0, -1, 1, 1, 0, 1, 2], 128);
    case 'edge-detection':
      return convolve3x3(out, width, height, [-1, -1, -1, -1, 8, -1, -1, -1, -1], 0);
    case 'sharpen-image':
      return convolve3x3(out, width, height, [0, -1, 0, -1, 5, -1, 0, -1, 0], 0);
    case 'photo-to-sketch': {
      const edges = convolve3x3(out, width, height, [-1, -1, -1, -1, 8, -1, -1, -1, -1], 0);
      for (let i = 0; i < edges.length; i += 4) {
        const y = 255 - Math.round(0.2126 * edges[i] + 0.7152 * edges[i + 1] + 0.0722 * edges[i + 2]);
        edges[i] = edges[i + 1] = edges[i + 2] = y;
      }
      return edges;
    }
    case 'blur-image': {
      const passes = Math.max(1, Math.min(6, Math.round(Number(params['radius'] ?? 3))));
      let cur: Uint8ClampedArray = out;
      const box = [1 / 9, 1 / 9, 1 / 9, 1 / 9, 1 / 9, 1 / 9, 1 / 9, 1 / 9, 1 / 9];
      for (let p = 0; p < passes; p++) cur = convolve3x3(cur, width, height, box, 0);
      return cur;
    }
    case 'vignette-effect': {
      const strength = Math.max(0.1, Math.min(1, Number(params['intensity'] ?? 65) / 100));
      const cx = width / 2;
      const cy = height / 2;
      const maxDist = Math.hypot(cx, cy) || 1;
      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          const d = Math.hypot(x - cx, y - cy) / maxDist;
          const factor = Math.max(0, 1 - strength * d * d);
          const idx = (y * width + x) * 4;
          out[idx] = clampByte(out[idx] * factor);
          out[idx + 1] = clampByte(out[idx + 1] * factor);
          out[idx + 2] = clampByte(out[idx + 2] * factor);
        }
      }
      return out;
    }
    case 'film-grain': {
      const amt = Number(params['intensity'] ?? 32);
      let seed = 1337;
      for (let i = 0; i < out.length; i += 4) {
        seed = (seed * 1664525 + 1013904223) >>> 0;
        const delta = ((seed / 0xffffffff) - 0.5) * 2 * amt;
        out[i] = clampByte(out[i] + delta);
        out[i + 1] = clampByte(out[i + 1] + delta);
        out[i + 2] = clampByte(out[i + 2] + delta);
      }
      return out;
    }
    case 'halftone-generator': {
      const bayer = [
        [0, 8, 2, 10],
        [12, 4, 14, 6],
        [3, 11, 1, 9],
        [15, 7, 13, 5],
      ];
      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          const idx = (y * width + x) * 4;
          const lum = 0.2126 * out[idx] + 0.7152 * out[idx + 1] + 0.0722 * out[idx + 2];
          const th = ((bayer[y % 4][x % 4] + 0.5) / 16) * 255;
          const v = lum >= th ? 255 : 0;
          out[idx] = out[idx + 1] = out[idx + 2] = v;
        }
      }
      return out;
    }
    case 'pixel-art-maker':
    case 'image-pixelate':
    case 'image-redact': {
      const block = Math.max(2, Math.min(64, Number(params['pixelSize'] ?? 10)));
      for (let by = 0; by < height; by += block) {
        for (let bx = 0; bx < width; bx += block) {
          let r = 0, g = 0, b = 0, a = 0, cnt = 0;
          for (let y = by; y < Math.min(height, by + block); y++) {
            for (let x = bx; x < Math.min(width, bx + block); x++) {
              const i = (y * width + x) * 4;
              r += out[i]; g += out[i + 1]; b += out[i + 2]; a += out[i + 3]; cnt++;
            }
          }
          const mr = Math.round(r / cnt), mg = Math.round(g / cnt), mb = Math.round(b / cnt), ma = Math.round(a / cnt);
          for (let y = by; y < Math.min(height, by + block); y++) {
            for (let x = bx; x < Math.min(width, bx + block); x++) {
              const i = (y * width + x) * 4;
              out[i] = mr; out[i + 1] = mg; out[i + 2] = mb; out[i + 3] = ma;
            }
          }
        }
      }
      return out;
    }
    case 'remove-white-background':
    case 'remove-background': {
      const tol = Math.max(5, Math.min(180, Number(params['tolerance'] ?? 38)));
      // For remove-background, sample top-left corner; for remove-white-background, use pure white
      const bgR = operationId === 'remove-white-background' ? 255 : out[0];
      const bgG = operationId === 'remove-white-background' ? 255 : out[1];
      const bgB = operationId === 'remove-white-background' ? 255 : out[2];
      for (let i = 0; i < out.length; i += 4) {
        const dist = Math.hypot(out[i] - bgR, out[i + 1] - bgG, out[i + 2] - bgB);
        if (dist <= tol) out[i + 3] = 0;
      }
      return out;
    }
    case 'green-screen-remover': {
      const tol = Math.max(10, Math.min(160, Number(params['tolerance'] ?? 45)));
      for (let i = 0; i < out.length; i += 4) {
        const r = out[i], g = out[i + 1], b = out[i + 2];
        if (g > 80 && g - Math.max(r, b) >= tol) out[i + 3] = 0;
      }
      return out;
    }
    case 'signature-extractor': {
      const th = Number(params['threshold'] ?? 175);
      for (let i = 0; i < out.length; i += 4) {
        const lum = 0.2126 * out[i] + 0.7152 * out[i + 1] + 0.0722 * out[i + 2];
        if (lum >= th) {
          out[i + 3] = 0;
        } else {
          out[i] = out[i + 1] = out[i + 2] = 15;
          out[i + 3] = 255;
        }
      }
      return out;
    }
    case 'image-filters':
    case 'image-effects': {
      const contrast = Number(params['contrast'] ?? 115) / 100;
      const brightness = Number(params['brightness'] ?? 105) / 100;
      for (let i = 0; i < out.length; i += 4) {
        out[i] = clampByte(((out[i] * brightness - 128) * contrast) + 128);
        out[i + 1] = clampByte(((out[i + 1] * brightness - 128) * contrast) + 128);
        out[i + 2] = clampByte(((out[i + 2] * brightness - 128) * contrast) + 128);
      }
      return out;
    }
    default:
      throw new Error(`Efecto de píxeles no soportado: ${operationId}`);
  }
}

export function extractDominantColors(data: Uint8ClampedArray, maxColors = 6): readonly { hex: string; percent: number }[] {
  const buckets = new Map<string, number>();
  let total = 0;
  for (let i = 0; i < data.length; i += 16) {
    if (data[i + 3] < 128) continue;
    const r = (data[i] >> 4) << 4;
    const g = (data[i + 1] >> 4) << 4;
    const b = (data[i + 2] >> 4) << 4;
    const hex = `#${[r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('')}`;
    buckets.set(hex, (buckets.get(hex) ?? 0) + 1);
    total++;
  }
  return [...buckets.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, maxColors)
    .map(([hex, count]) => ({ hex, percent: Number(((count / Math.max(1, total)) * 100).toFixed(1)) }));
}

export function imageToAscii(data: Uint8ClampedArray, width: number, height: number, cols = 64): string {
  const ramp = '@%#*+=-:. ';
  const targetCols = Math.min(width, Math.max(16, cols));
  const stepX = width / targetCols;
  const stepY = stepX * 2;
  const lines: string[] = [];
  for (let y = 0; y < height; y += stepY) {
    let line = '';
    for (let x = 0; x < width; x += stepX) {
      const idx = (Math.floor(y) * width + Math.floor(x)) * 4;
      const lum = 0.2126 * data[idx] + 0.7152 * data[idx + 1] + 0.0722 * data[idx + 2];
      line += ramp[Math.min(ramp.length - 1, Math.floor((lum / 256) * ramp.length))];
    }
    lines.push(line);
  }
  return lines.join('\n');
}

export function encodeIcoFromPng(pngBytes: Uint8Array, width: number, height: number): Uint8Array {
  const out = new Uint8Array(22 + pngBytes.length);
  const view = new DataView(out.buffer);
  view.setUint16(0, 0, true); // reserved
  view.setUint16(2, 1, true); // ICO type
  view.setUint16(4, 1, true); // 1 image
  out[6] = width >= 256 ? 0 : width;
  out[7] = height >= 256 ? 0 : height;
  out[8] = 0;
  out[9] = 0;
  view.setUint16(10, 1, true); // color planes
  view.setUint16(12, 32, true); // bpp
  view.setUint32(14, pngBytes.length, true);
  view.setUint32(18, 22, true); // offset
  out.set(pngBytes, 22);
  return out;
}

export function stripJpegMetadata(bytes: Uint8Array): Uint8Array {
  if (bytes.length < 4 || bytes[0] !== 0xff || bytes[1] !== 0xd8) {
    return bytes;
  }
  const out: number[] = [0xff, 0xd8];
  let i = 2;
  while (i + 1 < bytes.length) {
    if (bytes[i] !== 0xff) {
      for (let k = i; k < bytes.length; k++) out.push(bytes[k]);
      break;
    }
    const marker = bytes[i + 1];
    if (marker === 0xda) {
      for (let k = i; k < bytes.length; k++) out.push(bytes[k]);
      break;
    }
    if (marker === 0xd9) {
      out.push(0xff, 0xd9);
      break;
    }
    if (i + 3 >= bytes.length) break;
    const segLen = (bytes[i + 2] << 8) | bytes[i + 3];
    const isMeta = marker === 0xe1 || marker === 0xed || marker === 0xfe;
    if (!isMeta) {
      for (let k = i; k < Math.min(bytes.length, i + 2 + segLen); k++) out.push(bytes[k]);
    }
    i += 2 + segLen;
  }
  return new Uint8Array(out);
}
