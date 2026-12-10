export interface GlassConfig {
  readonly tintHex: string;
  readonly opacity: number;
  readonly blurPx: number;
  readonly saturatePct: number;
  readonly borderOpacity: number;
  readonly radiusPx: number;
}

export interface GlassBackdrop {
  readonly id: string;
  readonly name: string;
  readonly cssBackground: string;
}

export const GLASS_BACKDROPS: readonly GlassBackdrop[] = [
  {
    id: 'ocean',
    name: 'Océano',
    cssBackground:
      'radial-gradient(circle at 20% 20%, #38bdf8, transparent 45%), radial-gradient(circle at 80% 75%, #818cf8, transparent 50%), linear-gradient(135deg, #0f172a, #1e3a8a)',
  },
  {
    id: 'sunset',
    name: 'Atardecer',
    cssBackground:
      'radial-gradient(circle at 25% 30%, #fb923c, transparent 45%), radial-gradient(circle at 75% 70%, #f43f5e, transparent 50%), linear-gradient(135deg, #311042, #7c2d12)',
  },
  {
    id: 'aurora',
    name: 'Aurora',
    cssBackground:
      'radial-gradient(circle at 30% 25%, #34d399, transparent 48%), radial-gradient(circle at 75% 80%, #22d3ee, transparent 48%), linear-gradient(135deg, #022c22, #0f172a)',
  },
];

function hexToRgbTuple(hex: string): [number, number, number] {
  const clean = hex.trim().replace(/^#/, '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) return [255, 255, 255];
  return [
    parseInt(full.slice(0, 2), 16),
    parseInt(full.slice(2, 4), 16),
    parseInt(full.slice(4, 6), 16),
  ];
}

export interface GlassStyleTokens {
  readonly background: string;
  readonly backdropFilter: string;
  readonly border: string;
  readonly borderRadius: string;
  readonly boxShadow: string;
  readonly cssCode: string;
}

export function buildGlassStyles(config: GlassConfig): GlassStyleTokens {
  const [r, g, b] = hexToRgbTuple(config.tintHex);
  const alpha = Number(Math.max(0, Math.min(1, config.opacity)).toFixed(2));
  const borderAlpha = Number(Math.max(0, Math.min(1, config.borderOpacity)).toFixed(2));
  const blur = Math.max(0, Math.round(config.blurPx));
  const sat = Math.max(100, Math.round(config.saturatePct));
  const radius = Math.max(0, Math.round(config.radiusPx));

  const background = `rgba(${r}, ${g}, ${b}, ${alpha})`;
  const backdropFilter = `blur(${blur}px) saturate(${sat}%)`;
  const border = `1px solid rgba(${r}, ${g}, ${b}, ${borderAlpha})`;
  const borderRadius = `${radius}px`;
  const boxShadow = '0 12px 32px rgba(15, 23, 42, 0.22)';

  const cssCode = [
    `background: ${background};`,
    `backdrop-filter: ${backdropFilter};`,
    `-webkit-backdrop-filter: ${backdropFilter};`,
    `border: ${border};`,
    `border-radius: ${borderRadius};`,
    `box-shadow: ${boxShadow};`,
  ].join('\n');

  return { background, backdropFilter, border, borderRadius, boxShadow, cssCode };
}
