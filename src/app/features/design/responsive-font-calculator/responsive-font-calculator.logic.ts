export interface FluidClampInput {
  readonly minFontPx: number;
  readonly maxFontPx: number;
  readonly minViewportPx: number;
  readonly maxViewportPx: number;
  readonly rootFontPx: number;
}

export interface FluidClampResult {
  readonly minRem: number;
  readonly maxRem: number;
  readonly slopeVw: number;
  readonly interceptRem: number;
  readonly clampExpression: string;
  readonly cssRule: string;
}

export function calculateFluidClamp(input: FluidClampInput): FluidClampResult {
  const { minFontPx, maxFontPx, minViewportPx, maxViewportPx, rootFontPx } = input;
  if (
    !Number.isFinite(minFontPx) ||
    !Number.isFinite(maxFontPx) ||
    !Number.isFinite(minViewportPx) ||
    !Number.isFinite(maxViewportPx) ||
    !Number.isFinite(rootFontPx)
  ) {
    throw new Error('Todos los parámetros deben ser valores numéricos finitos.');
  }
  if (rootFontPx <= 0 || minFontPx <= 0 || maxFontPx <= 0) {
    throw new Error('Los tamaños de fuente y raíz deben ser mayores que 0 px.');
  }
  if (minViewportPx <= 0 || maxViewportPx <= minViewportPx) {
    throw new Error('El ancho máximo de viewport debe ser mayor que el mínimo (> 0 px).');
  }

  const minRem = Number((minFontPx / rootFontPx).toFixed(4));
  const maxRem = Number((maxFontPx / rootFontPx).toFixed(4));

  const slope = (maxFontPx - minFontPx) / (maxViewportPx - minViewportPx);
  const slopeVw = Number((slope * 100).toFixed(4));
  const interceptPx = minFontPx - slope * minViewportPx;
  const interceptRem = Number((interceptPx / rootFontPx).toFixed(4));

  const lower = Math.min(minRem, maxRem);
  const upper = Math.max(minRem, maxRem);

  const sign = slopeVw >= 0 ? '+' : '-';
  const preferred = `${interceptRem}rem ${sign} ${Math.abs(slopeVw)}vw`;
  const clampExpression = `clamp(${lower}rem, ${preferred}, ${upper}rem)`;

  return {
    minRem: lower,
    maxRem: upper,
    slopeVw,
    interceptRem,
    clampExpression,
    cssRule: `font-size: ${clampExpression};`,
  };
}

export function evaluateFontSizeAtViewport(input: FluidClampInput, viewportPx: number): number {
  const { minFontPx, maxFontPx, minViewportPx, maxViewportPx } = input;
  if (viewportPx <= minViewportPx) return Number(minFontPx.toFixed(2));
  if (viewportPx >= maxViewportPx) return Number(maxFontPx.toFixed(2));
  const ratio = (viewportPx - minViewportPx) / (maxViewportPx - minViewportPx);
  return Number((minFontPx + ratio * (maxFontPx - minFontPx)).toFixed(2));
}
