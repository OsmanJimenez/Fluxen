import {
  EngineAdapter,
  EngineDescriptor,
  EngineExecutionContext,
  EngineResult,
} from '../../core/models/engine.model';

export interface DesignOutput {
  readonly code: string;
  readonly previewStyle?: Readonly<Record<string, string>>;
  readonly svgPreview?: string;
  readonly swatches?: readonly { label: string; hex: string }[];
  readonly stats?: Readonly<Record<string, string | number>>;
  readonly fileName?: string;
  readonly mimeType?: string;
}

export const SOCIAL_PRESETS: Record<string, { label: string; width: number; height: number }> = {
  'instagram-post-image': { label: 'Instagram Post (1:1)', width: 1080, height: 1080 },
  'instagram-story-image': { label: 'Instagram Story (9:16)', width: 1080, height: 1920 },
  'x-post-image': { label: 'X / Twitter Post (16:9)', width: 1200, height: 675 },
  'x-header-image': { label: 'X / Twitter Header (3:1)', width: 1500, height: 500 },
  'linkedin-post-image': { label: 'LinkedIn Post', width: 1200, height: 627 },
  'linkedin-banner-image': { label: 'LinkedIn Banner', width: 1584, height: 396 },
  'youtube-thumbnail-image': { label: 'YouTube Miniatura (16:9)', width: 1280, height: 720 },
  'youtube-banner-image': { label: 'YouTube Banner', width: 2560, height: 1440 },
  'profile-picture-maker': { label: 'Foto de Perfil (1:1)', width: 512, height: 512 },
  'og-image-maker': { label: 'Open Graph (1200×630)', width: 1200, height: 630 },
  'social-image-maker': { label: 'Social Card (1200×630)', width: 1200, height: 630 },
  'social-image-resizer': { label: 'Social Universal (1200×630)', width: 1200, height: 630 },
};

function parseHex(hex: string): [number, number, number] {
  const clean = hex.replace('#', '').trim();
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean.padEnd(6, '0').slice(0, 6);
  const n = parseInt(full, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function rgbToHex(r: number, g: number, b: number): string {
  const clamp = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
  return `#${[clamp(r), clamp(g), clamp(b)].map((v) => v.toString(16).padStart(2, '0')).join('')}`;
}

function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
      case g: h = ((b - r) / d + 2) / 6; break;
      case b: h = ((r - g) / d + 4) / 6; break;
    }
  }
  return [Math.round(h * 360), Math.round(s * 100), Math.round(l * 100)];
}

function hslToHex(h: number, s: number, l: number): string {
  s /= 100; l /= 100;
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) => {
    const k = (n + h / 30) % 12;
    const col = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * col);
  };
  return rgbToHex(f(0), f(8), f(4));
}

function relativeLuminance(r: number, g: number, b: number): number {
  const lin = [r, g, b].map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
}

export function contrastRatio(hex1: string, hex2: string): number {
  const l1 = relativeLuminance(...parseHex(hex1));
  const l2 = relativeLuminance(...parseHex(hex2));
  const [hi, lo] = l1 > l2 ? [l1, l2] : [l2, l1];
  return Number(((hi + 0.05) / (lo + 0.05)).toFixed(2));
}

function buildSocialSvg(title: string, subtitle: string, c1: string, c2: string, w: number, h: number): string {
  const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${Math.min(640, w)}" height="${Math.round((Math.min(640, w) * h) / w)}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${c1}"/>
      <stop offset="100%" stop-color="${c2}"/>
    </linearGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#bg)"/>
  <rect x="${Math.round(w * 0.06)}" y="${Math.round(h * 0.1)}" width="${Math.round(w * 0.88)}" height="${Math.round(h * 0.8)}" rx="28" fill="rgba(15,23,42,0.34)" stroke="rgba(255,255,255,0.22)" stroke-width="2"/>
  <text x="${Math.round(w * 0.11)}" y="${Math.round(h * 0.46)}" fill="#ffffff" font-family="system-ui,sans-serif" font-weight="800" font-size="${Math.round(Math.min(w, h) * 0.09)}">${esc(title)}</text>
  <text x="${Math.round(w * 0.11)}" y="${Math.round(h * 0.62)}" fill="rgba(255,255,255,0.86)" font-family="system-ui,sans-serif" font-weight="500" font-size="${Math.round(Math.min(w, h) * 0.045)}">${esc(subtitle)}</text>
</svg>`;
}

export function runDesignSocialOperation(
  operationId: string,
  params: Readonly<Record<string, unknown>>
): DesignOutput {
  const c1 = String(params['color1'] ?? '#2563eb');
  const c2 = String(params['color2'] ?? '#0ea5e9');
  const angle = Number(params['angle'] ?? 135);
  const radius = Number(params['radius'] ?? 20);
  const text = String(params['input'] ?? 'Fluxen Universal Toolkit');
  const subtitle = String(params['subtitle'] ?? '100 % local · Privacidad sin compromisos');

  if (operationId in SOCIAL_PRESETS) {
    const preset = SOCIAL_PRESETS[operationId];
    const svg = buildSocialSvg(text, subtitle, c1, c2, preset.width, preset.height);
    return {
      code: svg,
      svgPreview: svg,
      stats: { Formato: preset.label, Dimensiones: `${preset.width}×${preset.height}` },
      fileName: `${operationId}.svg`,
      mimeType: 'image/svg+xml',
    };
  }

  switch (operationId) {
    case 'color-tools': {
      const [r, g, b] = parseHex(c1);
      const [h, s, l] = rgbToHsl(r, g, b);
      const k = 1 - Math.max(r / 255, g / 255, b / 255);
      const c = k < 1 ? Math.round(((1 - r / 255 - k) / (1 - k)) * 100) : 0;
      const m = k < 1 ? Math.round(((1 - g / 255 - k) / (1 - k)) * 100) : 0;
      const y = k < 1 ? Math.round(((1 - b / 255 - k) / (1 - k)) * 100) : 0;
      return {
        code: `HEX: ${c1.toUpperCase()}\nRGB: rgb(${r}, ${g}, ${b})\nHSL: hsl(${h}, ${s}%, ${l}%)\nCMYK: cmyk(${c}%, ${m}%, ${y}%, ${Math.round(k * 100)}%)`,
        previewStyle: { background: c1 },
        swatches: [{ label: 'Principal', hex: c1 }],
      };
    }
    case 'contrast-checker': {
      const ratio = contrastRatio(c1, c2);
      const aa = ratio >= 4.5 ? 'CUMPLE AA' : 'NO CUMPLE AA';
      const aaa = ratio >= 7 ? 'CUMPLE AAA' : 'NO CUMPLE AAA';
      return {
        code: `Ratio de contraste: ${ratio}:1\nTexto normal WCAG AA (≥4.5:1): ${aa}\nTexto normal WCAG AAA (≥7:1): ${aaa}\nTexto grande AA (≥3:1): ${ratio >= 3 ? 'CUMPLE' : 'NO CUMPLE'}`,
        previewStyle: { background: c2, color: c1 },
        stats: { Ratio: `${ratio}:1`, WCAG_AA: aa },
      };
    }
    case 'palette-generator': {
      const [r, g, b] = parseHex(c1);
      const [h, s, l] = rgbToHsl(r, g, b);
      const swatches = [
        { label: 'Base', hex: hslToHex(h, s, l) },
        { label: 'Complementario', hex: hslToHex((h + 180) % 360, s, l) },
        { label: 'Análogo -30°', hex: hslToHex((h + 330) % 360, s, l) },
        { label: 'Análogo +30°', hex: hslToHex((h + 30) % 360, s, l) },
        { label: 'Claro', hex: hslToHex(h, Math.max(15, s - 10), Math.min(92, l + 24)) },
        { label: 'Oscuro', hex: hslToHex(h, s, Math.max(12, l - 24)) },
      ];
      return {
        code: `:root {\n${swatches.map((sw, i) => `  --color-${i + 1}: ${sw.hex}; /* ${sw.label} */`).join('\n')}\n}`,
        swatches,
      };
    }
    case 'color-blindness-simulator': {
      const [r, g, b] = parseHex(c1);
      const protan = rgbToHex(0.567 * r + 0.433 * g, 0.558 * r + 0.442 * g, 0.242 * g + 0.758 * b);
      const deutan = rgbToHex(0.625 * r + 0.375 * g, 0.7 * r + 0.3 * g, 0.3 * g + 0.7 * b);
      const tritan = rgbToHex(0.95 * r + 0.05 * g, 0.433 * g + 0.567 * b, 0.475 * g + 0.525 * b);
      return {
        code: `Original: ${c1}\nProtanopía: ${protan}\nDeuteranopía: ${deutan}\nTritanopía: ${tritan}`,
        swatches: [
          { label: 'Original', hex: c1 },
          { label: 'Protanopía', hex: protan },
          { label: 'Deuteranopía', hex: deutan },
          { label: 'Tritanopía', hex: tritan },
        ],
      };
    }
    case 'gradient-generator':
    case 'mesh-gradient-generator':
    case 'background-generator': {
      const bg =
        operationId === 'mesh-gradient-generator'
          ? `radial-gradient(at 20% 20%, ${c1} 0px, transparent 55%), radial-gradient(at 80% 30%, ${c2} 0px, transparent 55%), radial-gradient(at 50% 85%, #0f172a 0px, transparent 70%), ${c1}`
          : `linear-gradient(${angle}deg, ${c1}, ${c2})`;
      return {
        code: `background: ${bg};`,
        previewStyle: { background: bg },
      };
    }
    case 'css-shadow': {
      const val = `0 18px 42px -12px ${c1}55, 0 6px 16px -4px rgba(15, 23, 42, 0.16)`;
      return { code: `box-shadow: ${val};`, previewStyle: { boxShadow: val, background: '#ffffff' } };
    }
    case 'text-shadow-generator': {
      const val = `0 4px 14px ${c1}88`;
      return { code: `text-shadow: ${val};`, previewStyle: { textShadow: val } };
    }
    case 'border-radius':
      return {
        code: `border-radius: ${radius}px;`,
        previewStyle: { borderRadius: `${radius}px`, background: `linear-gradient(${angle}deg, ${c1}, ${c2})` },
      };
    case 'glassmorphism-generator': {
      const css = `background: rgba(255, 255, 255, 0.18);\nbackdrop-filter: blur(16px);\n-webkit-backdrop-filter: blur(16px);\nborder: 1px solid rgba(255, 255, 255, 0.3);\nborder-radius: ${radius}px;`;
      return { code: css, previewStyle: { background: `linear-gradient(${angle}deg, ${c1}, ${c2})`, borderRadius: `${radius}px` } };
    }
    case 'neumorphism-generator': {
      const css = `background: #e8edf5;\nborder-radius: ${radius}px;\nbox-shadow: 10px 10px 24px #c5ccd6, -10px -10px 24px #ffffff;`;
      return { code: css, previewStyle: { background: '#e8edf5', borderRadius: `${radius}px`, boxShadow: '10px 10px 24px #c5ccd6, -10px -10px 24px #ffffff' } };
    }
    case 'neo-brutalism-generator': {
      const css = `background: ${c1};\ncolor: #0f172a;\nborder: 3px solid #0f172a;\nborder-radius: ${Math.min(12, radius)}px;\nbox-shadow: 6px 6px 0px #0f172a;`;
      return { code: css, previewStyle: { background: c1, border: '3px solid #0f172a', boxShadow: '6px 6px 0px #0f172a' } };
    }
    case 'clamp-generator':
    case 'type-scale': {
      const minPx = Number(params['minPx'] ?? 16);
      const maxPx = Number(params['maxPx'] ?? 40);
      const slope = ((maxPx - minPx) / (1280 - 360)) * 100;
      const intercept = minPx - (slope / 100) * 360;
      const clampCss = `font-size: clamp(${(minPx / 16).toFixed(3)}rem, ${(intercept / 16).toFixed(3)}rem + ${slope.toFixed(3)}vw, ${(maxPx / 16).toFixed(3)}rem);`;
      return { code: clampCss };
    }
    case 'svg-optimizer':
    case 'svg-tools':
    case 'svg-inspector': {
      const rawSvg = text.includes('<svg')
        ? text
        : `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><circle cx="60" cy="60" r="48" fill="${c1}"/></svg>`;
      const optimized = rawSvg
        .replace(/<!--[\s\S]*?-->/g, '')
        .replace(/\s{2,}/g, ' ')
        .replace(/>\s+</g, '><')
        .trim();
      return {
        code: optimized,
        svgPreview: optimized,
        stats: { OriginalBytes: rawSvg.length, OptimizadoBytes: optimized.length },
        fileName: 'optimized.svg',
        mimeType: 'image/svg+xml',
      };
    }
    case 'code-to-image': {
      const svg = buildSocialSvg('Code Snapshot', text.slice(0, 64), '#0f172a', c1, 1000, 560);
      return { code: svg, svgPreview: svg, fileName: 'code-snapshot.svg', mimeType: 'image/svg+xml' };
    }
    case 'pattern-generator':
    case 'css-pattern-generator': {
      const bg = `radial-gradient(${c1} 1.5px, transparent 1.5px), ${c2}22`;
      const css = `background-color: ${c2}22;\nbackground-image: radial-gradient(${c1} 1.5px, transparent 1.5px);\nbackground-size: 20px 20px;`;
      return { code: css, previewStyle: { background: bg, backgroundSize: '20px 20px' } };
    }
    case 'noise-texture-generator':
    case 'css-noise-generator': {
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="260" height="160"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3"/></filter><rect width="100%" height="100%" fill="${c1}"/><rect width="100%" height="100%" filter="url(#n)" opacity="0.32"/></svg>`;
      return { code: svg, svgPreview: svg, fileName: 'noise-texture.svg', mimeType: 'image/svg+xml' };
    }
    case 'css-button-generator': {
      const css = `background: ${c1};\ncolor: #ffffff;\nborder: none;\nborder-radius: ${radius}px;\npadding: 0.7rem 1.4rem;\nfont-weight: 600;\ncursor: pointer;`;
      return { code: css, previewStyle: { background: c1, color: '#ffffff', borderRadius: `${radius}px` } };
    }
    case 'css-blob-generator': {
      const br = `${42 + (radius % 20)}% ${58 - (radius % 18)}% ${62 - (radius % 15)}% ${38 + (radius % 15)}% / ${48 + (radius % 14)}% ${36 + (radius % 18)}% ${64 - (radius % 18)}% ${52 - (radius % 14)}%`;
      return { code: `border-radius: ${br};\nbackground: linear-gradient(${angle}deg, ${c1}, ${c2});`, previewStyle: { borderRadius: br, background: `linear-gradient(${angle}deg, ${c1}, ${c2})` } };
    }
    case 'font-pairing':
      return {
        code: `/* Combinaciones tipográficas recomendadas */\n1. Inter (UI) + JetBrains Mono (Código)\n2. Plus Jakarta Sans (Títulos) + Inter (Cuerpo)\n3. Fraunces (Editorial) + Source Sans 3 (Lectura)\n4. Space Grotesk (Display) + IBM Plex Sans (Cuerpo)`,
      };
    case 'font-inspector':
      return {
        code: `Familia de ejemplo: ${text || 'system-ui, -apple-system, sans-serif'}\nSoporte FontFace API: ${typeof FontFace !== 'undefined' ? 'Disponible' : 'No disponible'}`,
      };
    default:
      throw new Error(`Operación de diseño no soportada: ${operationId}`);
  }
}

export class DesignSocialEngine implements EngineAdapter {
  constructor(readonly descriptor: EngineDescriptor) {}

  async execute(operationId: string, context: EngineExecutionContext): Promise<EngineResult> {
    context.onProgress({ mode: 'indeterminate', stage: 'Generando recurso visual...' });
    const out = runDesignSocialOperation(operationId, context.params);
    return {
      outputs: [
        {
          blob: new Blob([out.code], { type: out.mimeType ?? 'text/css;charset=utf-8' }),
          fileName: out.fileName ?? `${operationId}.css`,
          mimeType: out.mimeType ?? 'text/css',
        },
      ],
      summary: out.stats,
      report: out,
    };
  }
}
