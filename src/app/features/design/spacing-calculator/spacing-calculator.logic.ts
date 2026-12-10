export type SpacingScaleMode = 'linear' | 'tailwind' | 'geometric' | 'fibonacci';

export interface SpacingStep {
  readonly token: string;
  readonly multiplier: number;
  readonly px: number;
  readonly rem: number;
  readonly cssVar: string;
}

export interface SpacingScaleConfig {
  readonly baseUnitPx: number;
  readonly rootFontSizePx: number;
  readonly mode: SpacingScaleMode;
  readonly prefix: string;
  readonly steps: number;
}

export function pxToRem(px: number, rootFontSizePx = 16): number {
  if (!Number.isFinite(px) || !Number.isFinite(rootFontSizePx) || rootFontSizePx <= 0) {
    throw new Error('Los valores en px y tamaño raíz deben ser números finitos positivos.');
  }
  return Number((px / rootFontSizePx).toFixed(4));
}

export function remToPx(rem: number, rootFontSizePx = 16): number {
  if (!Number.isFinite(rem) || !Number.isFinite(rootFontSizePx) || rootFontSizePx <= 0) {
    throw new Error('Los valores en rem y tamaño raíz deben ser números finitos positivos.');
  }
  return Number((rem * rootFontSizePx).toFixed(2));
}

function sanitizePrefix(prefix: string): string {
  const cleaned = prefix.trim().replace(/[^a-zA-Z0-9_-]/g, '');
  if (!cleaned) return '--space';
  return cleaned.startsWith('--') ? cleaned : `--${cleaned}`;
}

export function generateSpacingScale(config: SpacingScaleConfig): SpacingStep[] {
  const { baseUnitPx, rootFontSizePx, mode, steps } = config;
  if (!Number.isFinite(baseUnitPx) || baseUnitPx <= 0) {
    throw new Error('La unidad base debe ser mayor que 0 px.');
  }
  if (!Number.isFinite(rootFontSizePx) || rootFontSizePx <= 0) {
    throw new Error('El tamaño de fuente raíz debe ser mayor que 0 px.');
  }
  const safeSteps = Math.max(2, Math.min(20, Math.round(steps)));
  const prefix = sanitizePrefix(config.prefix);

  let multipliers: number[];
  if (mode === 'tailwind') {
    const tw = [0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24, 32, 40, 48, 56, 64];
    multipliers = tw.slice(0, safeSteps);
  } else if (mode === 'geometric') {
    multipliers = Array.from({ length: safeSteps }, (_, i) => Number(Math.pow(1.5, i).toFixed(2)));
  } else if (mode === 'fibonacci') {
    multipliers = [];
    let a = 1;
    let b = 1;
    for (let i = 0; i < safeSteps; i++) {
      multipliers.push(a);
      const next = a + b;
      a = b;
      b = next;
    }
  } else {
    multipliers = Array.from({ length: safeSteps }, (_, i) => i + 1);
  }

  return multipliers.map((multiplier, index) => {
    const px = Number((baseUnitPx * multiplier).toFixed(2));
    const rem = pxToRem(px, rootFontSizePx);
    const token = mode === 'tailwind' ? String(multiplier).replace('.', '_') : String(index + 1);
    return {
      token,
      multiplier,
      px,
      rem,
      cssVar: `${prefix}-${token}`,
    };
  });
}

export function formatSpacingCss(scale: readonly SpacingStep[]): string {
  const lines = scale.map((step) => `  ${step.cssVar}: ${step.rem}rem; /* ${step.px}px */`);
  return `:root {\n${lines.join('\n')}\n}`;
}

export function formatSpacingJson(scale: readonly SpacingStep[]): string {
  const obj: Record<string, string> = {};
  for (const step of scale) {
    obj[step.token] = `${step.rem}rem`;
  }
  return JSON.stringify(obj, null, 2);
}
