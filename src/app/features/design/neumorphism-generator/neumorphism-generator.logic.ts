export type NeumorphismShape = 'flat' | 'concave' | 'convex' | 'pressed';
export type LightDirection = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';

export interface NeumorphismConfig {
  readonly baseHex: string;
  readonly shape: NeumorphismShape;
  readonly lightDirection: LightDirection;
  readonly distancePx: number;
  readonly blurPx: number;
  readonly intensity: number;
  readonly radiusPx: number;
}

export interface NeumorphismResult {
  readonly background: string;
  readonly boxShadow: string;
  readonly borderRadius: string;
  readonly lightColor: string;
  readonly darkColor: string;
  readonly cssCode: string;
}

export function adjustHexLuminance(hex: string, factor: number): string {
  const clean = hex.trim().replace(/^#/, '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) return '#e0e5ec';

  const channels = [0, 2, 4].map((idx) => {
    const val = parseInt(full.slice(idx, idx + 2), 16);
    const next = Math.max(0, Math.min(255, Math.round(val + val * factor)));
    return next.toString(16).padStart(2, '0');
  });
  return `#${channels.join('')}`;
}

const DIRECTION_VECTORS: Record<LightDirection, { x: number; y: number; angle: number }> = {
  'top-left': { x: 1, y: 1, angle: 145 },
  'top-right': { x: -1, y: 1, angle: 225 },
  'bottom-left': { x: 1, y: -1, angle: 45 },
  'bottom-right': { x: -1, y: -1, angle: 315 },
};

export function buildNeumorphismStyles(config: NeumorphismConfig): NeumorphismResult {
  const dist = Math.max(2, Math.round(config.distancePx));
  const blur = Math.max(0, Math.round(config.blurPx));
  const intensity = Math.max(0.05, Math.min(0.45, config.intensity));
  const radius = Math.max(0, Math.round(config.radiusPx));
  const vec = DIRECTION_VECTORS[config.lightDirection];

  const darkColor = adjustHexLuminance(config.baseHex, -intensity);
  const lightColor = adjustHexLuminance(config.baseHex, intensity);
  const dx = vec.x * dist;
  const dy = vec.y * dist;

  let background = config.baseHex;
  if (config.shape === 'concave') {
    const g1 = adjustHexLuminance(config.baseHex, -0.08);
    const g2 = adjustHexLuminance(config.baseHex, 0.08);
    background = `linear-gradient(${vec.angle}deg, ${g1}, ${g2})`;
  } else if (config.shape === 'convex') {
    const g1 = adjustHexLuminance(config.baseHex, 0.08);
    const g2 = adjustHexLuminance(config.baseHex, -0.08);
    background = `linear-gradient(${vec.angle}deg, ${g1}, ${g2})`;
  }

  const inset = config.shape === 'pressed' ? 'inset ' : '';
  const boxShadow = `${inset}${dx}px ${dy}px ${blur}px ${darkColor}, ${inset}${-dx}px ${-dy}px ${blur}px ${lightColor}`;
  const borderRadius = `${radius}px`;

  const cssCode = [
    `border-radius: ${borderRadius};`,
    `background: ${background};`,
    `box-shadow: ${boxShadow};`,
  ].join('\n');

  return { background, boxShadow, borderRadius, lightColor, darkColor, cssCode };
}
