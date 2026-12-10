export interface NeoBrutalConfig {
  readonly surfaceHex: string;
  readonly inkHex: string;
  readonly borderPx: number;
  readonly shadowX: number;
  readonly shadowY: number;
  readonly radiusPx: number;
  readonly tactileHover: boolean;
}

export interface NeoBrutalPreset {
  readonly name: string;
  readonly surfaceHex: string;
  readonly inkHex: string;
  readonly borderPx: number;
  readonly shadowX: number;
  readonly shadowY: number;
  readonly radiusPx: number;
}

export const NEO_BRUTAL_PRESETS: readonly NeoBrutalPreset[] = [
  { name: 'Amarillo Acid', surfaceHex: '#fde047', inkHex: '#0f172a', borderPx: 3, shadowX: 6, shadowY: 6, radiusPx: 6 },
  { name: 'Menta', surfaceHex: '#6ee7b7', inkHex: '#0f172a', borderPx: 3, shadowX: 5, shadowY: 5, radiusPx: 0 },
  { name: 'Coral', surfaceHex: '#fb7185', inkHex: '#0f172a', borderPx: 4, shadowX: 8, shadowY: 8, radiusPx: 8 },
  { name: 'Lavanda', surfaceHex: '#c4b5fd', inkHex: '#1e1b4b', borderPx: 3, shadowX: 6, shadowY: 6, radiusPx: 12 },
];

export interface NeoBrutalStyles {
  readonly background: string;
  readonly color: string;
  readonly border: string;
  readonly borderRadius: string;
  readonly boxShadow: string;
  readonly cssCode: string;
}

export function buildNeoBrutalStyles(config: NeoBrutalConfig): NeoBrutalStyles {
  const b = Math.max(1, Math.round(config.borderPx));
  const sx = Math.round(config.shadowX);
  const sy = Math.round(config.shadowY);
  const r = Math.max(0, Math.round(config.radiusPx));

  const background = config.surfaceHex;
  const color = config.inkHex;
  const border = `${b}px solid ${config.inkHex}`;
  const borderRadius = `${r}px`;
  const boxShadow = `${sx}px ${sy}px 0px ${config.inkHex}`;

  const lines = [
    '.neo-brutal {',
    `  background: ${background};`,
    `  color: ${color};`,
    `  border: ${border};`,
    `  border-radius: ${borderRadius};`,
    `  box-shadow: ${boxShadow};`,
    '  transition: transform 0.12s ease, box-shadow 0.12s ease;',
    '}',
  ];

  if (config.tactileHover) {
    const hoverX = Math.round(sx / 2);
    const hoverY = Math.round(sy / 2);
    lines.push(
      '',
      '.neo-brutal:hover {',
      `  transform: translate(${hoverX}px, ${hoverY}px);`,
      `  box-shadow: ${sx - hoverX}px ${sy - hoverY}px 0px ${config.inkHex};`,
      '}',
      '',
      '.neo-brutal:active {',
      `  transform: translate(${sx}px, ${sy}px);`,
      `  box-shadow: 0px 0px 0px ${config.inkHex};`,
      '}',
    );
  }

  return {
    background,
    color,
    border,
    borderRadius,
    boxShadow,
    cssCode: lines.join('\n'),
  };
}
