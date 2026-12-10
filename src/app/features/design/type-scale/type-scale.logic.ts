export interface TypeScaleRatio {
  readonly label: string;
  readonly ratio: number;
}

export const TYPE_SCALE_RATIOS: readonly TypeScaleRatio[] = [
  { label: 'Minor Second (1.067)', ratio: 1.067 },
  { label: 'Major Second (1.125)', ratio: 1.125 },
  { label: 'Minor Third (1.200)', ratio: 1.2 },
  { label: 'Major Third (1.250)', ratio: 1.25 },
  { label: 'Perfect Fourth (1.333)', ratio: 1.333 },
  { label: 'Augmented Fourth (1.414)', ratio: 1.414 },
  { label: 'Perfect Fifth (1.500)', ratio: 1.5 },
  { label: 'Golden Ratio (1.618)', ratio: 1.618 },
];

export interface TypeScaleStep {
  readonly name: string;
  readonly exponent: number;
  readonly px: number;
  readonly rem: number;
  readonly lineHeight: number;
  readonly cssVar: string;
}

const STEP_NAMES: Record<number, string> = {
  6: 'display',
  5: 'h1',
  4: 'h2',
  3: 'h3',
  2: 'h4',
  1: 'h5',
  0: 'body',
  [-1]: 'sm',
  [-2]: 'xs',
};

export function generateTypeScale(
  basePx: number,
  ratio: number,
  rootPx = 16,
  stepsUp = 5,
  stepsDown = 2,
): TypeScaleStep[] {
  if (!Number.isFinite(basePx) || basePx <= 0) {
    throw new Error('El tamaño base debe ser mayor que 0 px.');
  }
  if (!Number.isFinite(ratio) || ratio <= 1) {
    throw new Error('La razón modular debe ser mayor que 1.');
  }
  if (!Number.isFinite(rootPx) || rootPx <= 0) {
    throw new Error('El tamaño raíz debe ser mayor que 0 px.');
  }

  const up = Math.max(1, Math.min(6, Math.round(stepsUp)));
  const down = Math.max(0, Math.min(2, Math.round(stepsDown)));
  const result: TypeScaleStep[] = [];

  for (let exp = up; exp >= -down; exp--) {
    const px = Number((basePx * Math.pow(ratio, exp)).toFixed(2));
    const rem = Number((px / rootPx).toFixed(4));
    const lineHeight = exp >= 4 ? 1.1 : exp >= 2 ? 1.25 : exp >= 0 ? 1.5 : 1.4;
    const name = STEP_NAMES[exp] ?? `step-${exp}`;
    result.push({
      name,
      exponent: exp,
      px,
      rem,
      lineHeight,
      cssVar: `--text-${name}`,
    });
  }

  return result;
}

export function formatTypeScaleCss(steps: readonly TypeScaleStep[]): string {
  const vars = steps.map(
    (s) => `  ${s.cssVar}: ${s.rem}rem; /* ${s.px}px · lh ${s.lineHeight} */`,
  );
  return `:root {\n${vars.join('\n')}\n}`;
}
