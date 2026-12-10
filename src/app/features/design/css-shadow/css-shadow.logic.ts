export interface ShadowLayer {
  readonly id: string;
  readonly x: number;
  readonly y: number;
  readonly blur: number;
  readonly spread: number;
  readonly color: string;
  readonly opacity: number;
  readonly inset: boolean;
}

export interface ShadowPreset {
  readonly name: string;
  readonly layers: ReadonlyArray<Omit<ShadowLayer, 'id'>>;
}

export const SHADOW_PRESETS: readonly ShadowPreset[] = [
  {
    name: 'Elevación suave',
    layers: [
      { x: 0, y: 1, blur: 2, spread: 0, color: '#0f172a', opacity: 0.06, inset: false },
      { x: 0, y: 8, blur: 24, spread: -4, color: '#0f172a', opacity: 0.14, inset: false },
    ],
  },
  {
    name: 'Tarjeta flotante',
    layers: [
      { x: 0, y: 4, blur: 6, spread: -2, color: '#0f172a', opacity: 0.08, inset: false },
      { x: 0, y: 20, blur: 32, spread: -8, color: '#0f172a', opacity: 0.18, inset: false },
    ],
  },
  {
    name: 'Neo-brutal',
    layers: [
      { x: 6, y: 6, blur: 0, spread: 0, color: '#0f172a', opacity: 1, inset: false },
    ],
  },
  {
    name: 'Interna (Inset)',
    layers: [
      { x: 0, y: 4, blur: 12, spread: 0, color: '#0f172a', opacity: 0.18, inset: true },
    ],
  },
];

export function hexWithOpacityToRgba(hex: string, opacity: number): string {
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
  const a = Number(Math.max(0, Math.min(1, opacity)).toFixed(2));
  return `rgba(${r}, ${g}, ${b}, ${a})`;
}

export function buildBoxShadowValue(layers: readonly ShadowLayer[]): string {
  if (layers.length === 0) return 'none';
  return layers
    .map((layer) => {
      const prefix = layer.inset ? 'inset ' : '';
      const rgba = hexWithOpacityToRgba(layer.color, layer.opacity);
      return `${prefix}${Math.round(layer.x)}px ${Math.round(layer.y)}px ${Math.max(0, Math.round(layer.blur))}px ${Math.round(layer.spread)}px ${rgba}`;
    })
    .join(',\n  ');
}

export function buildBoxShadowCss(layers: readonly ShadowLayer[]): string {
  return `box-shadow:\n  ${buildBoxShadowValue(layers)};`;
}
