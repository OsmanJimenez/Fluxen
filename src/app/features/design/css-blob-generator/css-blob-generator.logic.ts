export interface BlobShape {
  readonly topLeftH: number;
  readonly topRightH: number;
  readonly bottomRightH: number;
  readonly bottomLeftH: number;
  readonly topLeftV: number;
  readonly topRightV: number;
  readonly bottomRightV: number;
  readonly bottomLeftV: number;
  readonly borderRadius: string;
}

function seededRandom(seed: number): () => number {
  let state = (Math.floor(seed) >>> 0) || 1;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 0xffffffff;
  };
}

export function generateBlobShape(seed: number, irregularityPct: number): BlobShape {
  const spread = Math.max(5, Math.min(45, Math.round(irregularityPct / 2)));
  const rand = seededRandom(seed);
  const pick = () => Math.round(50 - spread + rand() * spread * 2);

  const topLeftH = pick();
  const topRightH = 100 - topLeftH;
  const bottomRightH = pick();
  const bottomLeftH = 100 - bottomRightH;

  const topLeftV = pick();
  const bottomLeftV = 100 - topLeftV;
  const topRightV = pick();
  const bottomRightV = 100 - topRightV;

  const borderRadius = `${topLeftH}% ${topRightH}% ${bottomRightH}% ${bottomLeftH}% / ${topLeftV}% ${topRightV}% ${bottomRightV}% ${bottomLeftV}%`;

  return {
    topLeftH,
    topRightH,
    bottomRightH,
    bottomLeftH,
    topLeftV,
    topRightV,
    bottomRightV,
    bottomLeftV,
    borderRadius,
  };
}

export function buildBlobCss(params: {
  borderRadius: string;
  sizePx: number;
  colorStart: string;
  colorEnd: string;
  useGradient: boolean;
}): string {
  const bg = params.useGradient
    ? `linear-gradient(135deg, ${params.colorStart}, ${params.colorEnd})`
    : params.colorStart;
  return [
    '.css-blob {',
    `  width: ${Math.round(params.sizePx)}px;`,
    `  height: ${Math.round(params.sizePx)}px;`,
    `  background: ${bg};`,
    `  border-radius: ${params.borderRadius};`,
    '}',
  ].join('\n');
}
