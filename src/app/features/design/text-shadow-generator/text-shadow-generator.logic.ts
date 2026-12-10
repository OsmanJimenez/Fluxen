export interface TextShadowLayer {
  readonly id: string;
  readonly x: number;
  readonly y: number;
  readonly blur: number;
  readonly color: string;
  readonly opacity: number;
}

export interface TextShadowPreset {
  readonly name: string;
  readonly textColor: string;
  readonly bgColor: string;
  readonly layers: ReadonlyArray<Omit<TextShadowLayer, 'id'>>;
}

export const TEXT_SHADOW_PRESETS: readonly TextShadowPreset[] = [
  {
    name: 'Sombra suave',
    textColor: '#0f172a',
    bgColor: '#f8fafc',
    layers: [{ x: 0, y: 4, blur: 12, color: '#0f172a', opacity: 0.25 }],
  },
  {
    name: 'Extrusión 3D',
    textColor: '#f8fafc',
    bgColor: '#1e293b',
    layers: [
      { x: 1, y: 1, blur: 0, color: '#334155', opacity: 1 },
      { x: 2, y: 2, blur: 0, color: '#334155', opacity: 1 },
      { x: 3, y: 3, blur: 0, color: '#0f172a', opacity: 1 },
      { x: 4, y: 4, blur: 0, color: '#0f172a', opacity: 1 },
    ],
  },
  {
    name: 'Neo-brutal',
    textColor: '#ffffff',
    bgColor: '#fde047',
    layers: [{ x: 4, y: 4, blur: 0, color: '#0f172a', opacity: 1 }],
  },
  {
    name: 'Glow neón',
    textColor: '#e0f2fe',
    bgColor: '#020617',
    layers: [
      { x: 0, y: 0, blur: 8, color: '#38bdf8', opacity: 0.9 },
      { x: 0, y: 0, blur: 24, color: '#0284c7', opacity: 0.75 },
    ],
  },
];

function hexToRgba(hex: string, opacity: number): string {
  const clean = hex.trim().replace(/^#/, '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) {
    return `rgba(15, 23, 42, ${Math.max(0, Math.min(1, opacity))})`;
  }
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${Number(Math.max(0, Math.min(1, opacity)).toFixed(2))})`;
}

export function buildTextShadowValue(layers: readonly TextShadowLayer[]): string {
  if (layers.length === 0) return 'none';
  return layers
    .map(
      (l) =>
        `${Math.round(l.x)}px ${Math.round(l.y)}px ${Math.max(0, Math.round(l.blur))}px ${hexToRgba(l.color, l.opacity)}`,
    )
    .join(',\n  ');
}

export function buildTextShadowCss(layers: readonly TextShadowLayer[]): string {
  return `text-shadow:\n  ${buildTextShadowValue(layers)};`;
}
