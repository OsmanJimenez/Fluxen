export type ButtonVariant = 'solid' | 'outline' | 'soft' | 'neo-brutal';
export type ButtonHoverEffect = 'lift' | 'glow' | 'press';

export interface CssButtonConfig {
  readonly label: string;
  readonly variant: ButtonVariant;
  readonly accentHex: string;
  readonly textHex: string;
  readonly paddingY: number;
  readonly paddingX: number;
  readonly radiusPx: number;
  readonly fontSizePx: number;
  readonly hoverEffect: ButtonHoverEffect;
}

export interface CssButtonOutput {
  readonly background: string;
  readonly color: string;
  readonly border: string;
  readonly boxShadow: string;
  readonly padding: string;
  readonly borderRadius: string;
  readonly fontSize: string;
  readonly cssCode: string;
}

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.trim().replace(/^#/, '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) return `rgba(37, 99, 235, ${alpha})`;
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function buildCssButton(config: CssButtonConfig): CssButtonOutput {
  const py = Math.max(4, Math.round(config.paddingY));
  const px = Math.max(8, Math.round(config.paddingX));
  const radius = Math.max(0, Math.round(config.radiusPx));
  const fs = Math.max(11, Math.round(config.fontSizePx));

  let background = config.accentHex;
  let color = config.textHex;
  let border = '1px solid transparent';
  let boxShadow = '0 2px 6px rgba(15, 23, 42, 0.12)';

  if (config.variant === 'outline') {
    background = 'transparent';
    color = config.accentHex;
    border = `2px solid ${config.accentHex}`;
    boxShadow = 'none';
  } else if (config.variant === 'soft') {
    background = hexToRgba(config.accentHex, 0.14);
    color = config.accentHex;
    border = `1px solid ${hexToRgba(config.accentHex, 0.25)}`;
    boxShadow = 'none';
  } else if (config.variant === 'neo-brutal') {
    background = config.accentHex;
    color = config.textHex;
    border = '3px solid #0f172a';
    boxShadow = '4px 4px 0px #0f172a';
  }

  const padding = `${py}px ${px}px`;
  const borderRadius = `${radius}px`;
  const fontSize = `${fs}px`;

  let hoverLines: string[];
  if (config.hoverEffect === 'glow') {
    hoverLines = [`  box-shadow: 0 0 0 4px ${hexToRgba(config.accentHex, 0.28)};`];
  } else if (config.hoverEffect === 'press') {
    hoverLines = [
      '  transform: translate(2px, 2px);',
      config.variant === 'neo-brutal'
        ? '  box-shadow: 2px 2px 0px #0f172a;'
        : '  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.12);',
    ];
  } else {
    hoverLines = [
      '  transform: translateY(-2px);',
      `  box-shadow: 0 8px 20px ${hexToRgba(config.accentHex, 0.3)};`,
    ];
  }

  const cssCode = [
    '.btn-custom {',
    '  display: inline-flex;',
    '  align-items: center;',
    '  justify-content: center;',
    `  padding: ${padding};`,
    `  font-size: ${fontSize};`,
    '  font-weight: 600;',
    `  color: ${color};`,
    `  background: ${background};`,
    `  border: ${border};`,
    `  border-radius: ${borderRadius};`,
    `  box-shadow: ${boxShadow};`,
    '  cursor: pointer;',
    '  transition: transform 0.15s ease, box-shadow 0.15s ease, background 0.15s ease;',
    '}',
    '',
    '.btn-custom:hover {',
    ...hoverLines,
    '}',
  ].join('\n');

  return { background, color, border, boxShadow, padding, borderRadius, fontSize, cssCode };
}
