export type CssPatternType = 'dots' | 'grid' | 'stripes' | 'checker' | 'crosshatch';

export interface CssPatternConfig {
  readonly type: CssPatternType;
  readonly sizePx: number;
  readonly fgColor: string;
  readonly bgColor: string;
}

export interface CssPatternOutput {
  readonly backgroundColor: string;
  readonly backgroundImage: string;
  readonly backgroundSize: string;
  readonly cssCode: string;
}

export function buildCssPattern(config: CssPatternConfig): CssPatternOutput {
  const s = Math.max(8, Math.min(80, Math.round(config.sizePx)));
  const fg = config.fgColor;
  const bg = config.bgColor;
  let backgroundImage = '';
  let backgroundSize = `${s}px ${s}px`;

  switch (config.type) {
    case 'dots':
      backgroundImage = `radial-gradient(${fg} 1.5px, transparent 1.5px)`;
      break;
    case 'grid':
      backgroundImage = `linear-gradient(to right, ${fg} 1px, transparent 1px), linear-gradient(to bottom, ${fg} 1px, transparent 1px)`;
      break;
    case 'stripes':
      backgroundImage = `repeating-linear-gradient(45deg, ${fg} 0, ${fg} 2px, transparent 2px, transparent ${s}px)`;
      backgroundSize = 'auto';
      break;
    case 'checker':
      backgroundImage = `conic-gradient(${fg} 90deg, transparent 90deg 180deg, ${fg} 180deg 270deg, transparent 270deg)`;
      break;
    case 'crosshatch':
      backgroundImage = `repeating-linear-gradient(45deg, ${fg} 0, ${fg} 1px, transparent 1px, transparent ${s}px), repeating-linear-gradient(-45deg, ${fg} 0, ${fg} 1px, transparent 1px, transparent ${s}px)`;
      backgroundSize = 'auto';
      break;
  }

  const lines = [
    '.css-pattern {',
    `  background-color: ${bg};`,
    `  background-image: ${backgroundImage};`,
  ];
  if (backgroundSize !== 'auto') {
    lines.push(`  background-size: ${backgroundSize};`);
  }
  lines.push('}');

  return {
    backgroundColor: bg,
    backgroundImage,
    backgroundSize,
    cssCode: lines.join('\n'),
  };
}
