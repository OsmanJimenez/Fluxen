export type NoiseType = 'fractalNoise' | 'turbulence';

export interface NoiseConfig {
  readonly type: NoiseType;
  readonly baseFrequency: number;
  readonly numOctaves: number;
  readonly opacity: number;
  readonly tileSizePx: number;
  readonly backgroundHex: string;
  readonly stitchTiles: boolean;
}

export interface NoiseOutput {
  readonly svgMarkup: string;
  readonly dataUrl: string;
  readonly cssCode: string;
}

export function buildNoiseSvg(config: NoiseConfig): string {
  const freq = Number(Math.max(0.05, Math.min(3, config.baseFrequency)).toFixed(2));
  const octaves = Math.max(1, Math.min(8, Math.round(config.numOctaves)));
  const size = Math.max(64, Math.min(512, Math.round(config.tileSizePx)));
  const opacity = Number(Math.max(0.02, Math.min(1, config.opacity)).toFixed(2));
  const stitch = config.stitchTiles ? 'stitch' : 'noStitch';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><filter id="n"><feTurbulence type="${config.type}" baseFrequency="${freq}" numOctaves="${octaves}" stitchTiles="${stitch}"/></filter><rect width="100%" height="100%" filter="url(#n)" opacity="${opacity}"/></svg>`;
}

export function encodeSvgDataUrl(svg: string): string {
  const encoded = encodeURIComponent(svg)
    .replace(/'/g, '%27')
    .replace(/"/g, '%22');
  return `data:image/svg+xml,${encoded}`;
}

export function buildNoiseOutput(config: NoiseConfig): NoiseOutput {
  const svgMarkup = buildNoiseSvg(config);
  const dataUrl = encodeSvgDataUrl(svgMarkup);
  const size = Math.max(64, Math.min(512, Math.round(config.tileSizePx)));
  const cssCode = [
    '.noise-surface {',
    `  background-color: ${config.backgroundHex};`,
    `  background-image: url("${dataUrl}");`,
    `  background-size: ${size}px ${size}px;`,
    '  background-repeat: repeat;',
    '}',
  ].join('\n');

  return { svgMarkup, dataUrl, cssCode };
}
