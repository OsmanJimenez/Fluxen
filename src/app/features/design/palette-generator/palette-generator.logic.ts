export type HarmonyMode =
  | 'complementary'
  | 'analogous'
  | 'triadic'
  | 'split-complementary'
  | 'tetradic'
  | 'monochromatic';

export interface RgbColor {
  readonly r: number;
  readonly g: number;
  readonly b: number;
}

export interface HslColor {
  readonly h: number;
  readonly s: number;
  readonly l: number;
}

export interface PaletteSwatch {
  readonly label: string;
  readonly hex: string;
  readonly hsl: string;
  readonly textColor: '#0f172a' | '#ffffff';
  readonly contrastWhite: number;
  readonly contrastDark: number;
}

export function hexToRgb(hex: string): RgbColor {
  const clean = hex.trim().replace(/^#/, '');
  if (!/^[0-9a-fA-F]{6}$/.test(clean) && !/^[0-9a-fA-F]{3}$/.test(clean)) {
    throw new Error(`Color HEX inválido: ${hex}`);
  }
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean;
  return {
    r: parseInt(full.slice(0, 2), 16),
    g: parseInt(full.slice(2, 4), 16),
    b: parseInt(full.slice(4, 6), 16),
  };
}

export function rgbToHex({ r, g, b }: RgbColor): string {
  const toHex = (n: number) =>
    Math.max(0, Math.min(255, Math.round(n)))
      .toString(16)
      .padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

export function rgbToHsl({ r, g, b }: RgbColor): HslColor {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const d = max - min;
  const l = (max + min) / 2;

  let h = 0;
  let s = 0;
  if (d !== 0) {
    s = d / (1 - Math.abs(2 * l - 1));
    if (max === rn) h = ((gn - bn) / d) % 6;
    else if (max === gn) h = (bn - rn) / d + 2;
    else h = (rn - gn) / d + 4;
    h = Math.round(h * 60);
    if (h < 0) h += 360;
  }

  return {
    h: Math.round(h) % 360,
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  };
}

export function hslToRgb({ h, s, l }: HslColor): RgbColor {
  const hn = ((h % 360) + 360) % 360;
  const sn = Math.max(0, Math.min(100, s)) / 100;
  const ln = Math.max(0, Math.min(100, l)) / 100;

  const c = (1 - Math.abs(2 * ln - 1)) * sn;
  const x = c * (1 - Math.abs(((hn / 60) % 2) - 1));
  const m = ln - c / 2;

  let r1 = 0;
  let g1 = 0;
  let b1 = 0;
  if (hn < 60) [r1, g1, b1] = [c, x, 0];
  else if (hn < 120) [r1, g1, b1] = [x, c, 0];
  else if (hn < 180) [r1, g1, b1] = [0, c, x];
  else if (hn < 240) [r1, g1, b1] = [0, x, c];
  else if (hn < 300) [r1, g1, b1] = [x, 0, c];
  else [r1, g1, b1] = [c, 0, x];

  return {
    r: Math.round((r1 + m) * 255),
    g: Math.round((g1 + m) * 255),
    b: Math.round((b1 + m) * 255),
  };
}

function relativeLuminance({ r, g, b }: RgbColor): number {
  const chan = [r, g, b].map((v) => {
    const n = v / 255;
    return n <= 0.03928 ? n / 12.92 : Math.pow((n + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * chan[0] + 0.7152 * chan[1] + 0.0722 * chan[2];
}

export function contrastRatio(a: RgbColor, b: RgbColor): number {
  const l1 = relativeLuminance(a);
  const l2 = relativeLuminance(b);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return Number(((lighter + 0.05) / (darker + 0.05)).toFixed(2));
}

function makeSwatch(label: string, hsl: HslColor): PaletteSwatch {
  const rgb = hslToRgb(hsl);
  const hex = rgbToHex(rgb);
  const cw = contrastRatio(rgb, { r: 255, g: 255, b: 255 });
  const cd = contrastRatio(rgb, { r: 15, g: 23, b: 42 });
  return {
    label,
    hex,
    hsl: `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`,
    textColor: cw >= cd ? '#ffffff' : '#0f172a',
    contrastWhite: cw,
    contrastDark: cd,
  };
}

export function generateHarmony(baseHex: string, mode: HarmonyMode): PaletteSwatch[] {
  const base = rgbToHsl(hexToRgb(baseHex));
  const shift = (deg: number, s = base.s, l = base.l): HslColor => ({
    h: (((base.h + deg) % 360) + 360) % 360,
    s,
    l,
  });

  switch (mode) {
    case 'complementary':
      return [
        makeSwatch('Base', base),
        makeSwatch('Complementario', shift(180)),
      ];
    case 'analogous':
      return [
        makeSwatch('-30°', shift(-30)),
        makeSwatch('Base', base),
        makeSwatch('+30°', shift(30)),
        makeSwatch('+60°', shift(60)),
      ];
    case 'triadic':
      return [
        makeSwatch('Base', base),
        makeSwatch('+120°', shift(120)),
        makeSwatch('+240°', shift(240)),
      ];
    case 'split-complementary':
      return [
        makeSwatch('Base', base),
        makeSwatch('+150°', shift(150)),
        makeSwatch('+210°', shift(210)),
      ];
    case 'tetradic':
      return [
        makeSwatch('Base', base),
        makeSwatch('+90°', shift(90)),
        makeSwatch('+180°', shift(180)),
        makeSwatch('+270°', shift(270)),
      ];
    case 'monochromatic':
      return [
        makeSwatch('Tinte 85%', shift(0, base.s, 85)),
        makeSwatch('Tinte 68%', shift(0, base.s, 68)),
        makeSwatch('Base', base),
        makeSwatch('Sombra 32%', shift(0, base.s, 32)),
        makeSwatch('Sombra 18%', shift(0, base.s, 18)),
      ];
  }
}

const SCALE_STOPS: ReadonlyArray<{ step: string; lightness: number }> = [
  { step: '50', lightness: 96 },
  { step: '100', lightness: 91 },
  { step: '200', lightness: 82 },
  { step: '300', lightness: 70 },
  { step: '400', lightness: 58 },
  { step: '500', lightness: 48 },
  { step: '600', lightness: 40 },
  { step: '700', lightness: 32 },
  { step: '800', lightness: 24 },
  { step: '900', lightness: 17 },
  { step: '950', lightness: 10 },
];

export function generateTintShadeScale(baseHex: string): PaletteSwatch[] {
  const base = rgbToHsl(hexToRgb(baseHex));
  return SCALE_STOPS.map(({ step, lightness }) =>
    makeSwatch(step, { h: base.h, s: base.s, l: lightness }),
  );
}

export function formatPaletteCss(scale: readonly PaletteSwatch[], name = 'brand'): string {
  const safe = name.trim().toLowerCase().replace(/[^a-z0-9-]/g, '') || 'brand';
  const lines = scale.map((s) => `  --color-${safe}-${s.label}: ${s.hex};`);
  return `:root {\n${lines.join('\n')}\n}`;
}
