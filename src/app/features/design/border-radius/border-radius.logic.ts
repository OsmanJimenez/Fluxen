export type BorderRadiusUnit = 'px' | '%';

export interface SimpleCorners {
  readonly tl: number;
  readonly tr: number;
  readonly br: number;
  readonly bl: number;
  readonly unit: BorderRadiusUnit;
}

export interface EllipticalCorners {
  readonly h1: number;
  readonly h2: number;
  readonly h3: number;
  readonly h4: number;
  readonly v1: number;
  readonly v2: number;
  readonly v3: number;
  readonly v4: number;
}

export function buildSimpleBorderRadius(c: SimpleCorners): string {
  const u = c.unit;
  const vals = [c.tl, c.tr, c.br, c.bl].map((v) => Math.max(0, Math.round(v)));
  if (vals.every((v) => v === vals[0])) {
    return `${vals[0]}${u}`;
  }
  return `${vals[0]}${u} ${vals[1]}${u} ${vals[2]}${u} ${vals[3]}${u}`;
}

export function buildEllipticalBorderRadius(c: EllipticalCorners): string {
  const clamp = (n: number) => Math.max(0, Math.min(100, Math.round(n)));
  const h = [c.h1, c.h2, c.h3, c.h4].map((v) => `${clamp(v)}%`).join(' ');
  const v = [c.v1, c.v2, c.v3, c.v4].map((v) => `${clamp(v)}%`).join(' ');
  return `${h} / ${v}`;
}

export function buildBorderRadiusCss(value: string): string {
  return `border-radius: ${value};`;
}
