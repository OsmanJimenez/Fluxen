export interface FontStackOption {
  readonly id: string;
  readonly name: string;
  readonly category: 'sans' | 'serif' | 'mono' | 'display';
  readonly stack: string;
}

export interface FontPairPreset {
  readonly id: string;
  readonly label: string;
  readonly mood: string;
  readonly headingId: string;
  readonly bodyId: string;
  readonly headingWeight: number;
  readonly headingTrackingEm: number;
}

export const FONT_STACKS: readonly FontStackOption[] = [
  { id: 'system-sans', name: 'System UI Sans', category: 'sans', stack: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif' },
  { id: 'humanist-sans', name: 'Humanist Sans', category: 'sans', stack: 'Seravek, "Gill Sans Nova", Ubuntu, Calibri, "DejaVu Sans", sans-serif' },
  { id: 'geometric-sans', name: 'Geometric Sans', category: 'sans', stack: 'Avenir, Montserrat, Corbel, "URW Gothic", source-sans-pro, sans-serif' },
  { id: 'editorial-serif', name: 'Editorial Serif', category: 'serif', stack: 'Iowan Old Style, "Palatino Linotype", "URW Palladio L", P052, Georgia, serif' },
  { id: 'classic-serif', name: 'Classic Transitional', category: 'serif', stack: 'Charter, "Bitstream Charter", "Sitka Text", Cambria, Georgia, serif' },
  { id: 'didone-serif', name: 'Modern Didone', category: 'serif', stack: 'Didot, "Bodoni MT", "Noto Serif Display", "Times New Roman", serif' },
  { id: 'slab-serif', name: 'Antique Slab', category: 'serif', stack: 'Rockwell, "Rockwell Nova", "Roboto Slab", "DejaVu Serif", serif' },
  { id: 'tech-mono', name: 'Technical Mono', category: 'mono', stack: 'ui-monospace, "Cascadia Code", "Source Code Pro", Menlo, Consolas, monospace' },
];

export const FONT_PAIR_PRESETS: readonly FontPairPreset[] = [
  {
    id: 'editorial',
    label: 'Editorial Moderno',
    mood: 'Revistas, ensayos y blogs',
    headingId: 'editorial-serif',
    bodyId: 'system-sans',
    headingWeight: 700,
    headingTrackingEm: -0.02,
  },
  {
    id: 'product-ui',
    label: 'Producto SaaS',
    mood: 'Aplicaciones y dashboards',
    headingId: 'geometric-sans',
    bodyId: 'system-sans',
    headingWeight: 700,
    headingTrackingEm: -0.025,
  },
  {
    id: 'developer-docs',
    label: 'Documentación Técnica',
    mood: 'APIs, ingeniería y changelogs',
    headingId: 'tech-mono',
    bodyId: 'humanist-sans',
    headingWeight: 700,
    headingTrackingEm: -0.03,
  },
  {
    id: 'luxury',
    label: 'Contraste Didone',
    mood: 'Portafolios y marca personal',
    headingId: 'didone-serif',
    bodyId: 'humanist-sans',
    headingWeight: 600,
    headingTrackingEm: -0.01,
  },
  {
    id: 'strong-slab',
    label: 'Titular Slab',
    mood: 'Landing pages de alto impacto',
    headingId: 'slab-serif',
    bodyId: 'system-sans',
    headingWeight: 700,
    headingTrackingEm: -0.015,
  },
];

export function findFontStack(id: string): FontStackOption {
  return FONT_STACKS.find((f) => f.id === id) ?? FONT_STACKS[0];
}

export function buildFontPairingCss(params: {
  headingStack: string;
  bodyStack: string;
  headingWeight: number;
  headingSizePx: number;
  bodySizePx: number;
  lineHeight: number;
  headingTrackingEm: number;
}): string {
  return [
    ':root {',
    `  --font-heading: ${params.headingStack};`,
    `  --font-body: ${params.bodyStack};`,
    '}',
    '',
    'h1, h2, h3 {',
    '  font-family: var(--font-heading);',
    `  font-weight: ${params.headingWeight};`,
    `  letter-spacing: ${params.headingTrackingEm}em;`,
    '}',
    '',
    'h1 {',
    `  font-size: ${params.headingSizePx}px;`,
    '  line-height: 1.15;',
    '}',
    '',
    'body {',
    '  font-family: var(--font-body);',
    `  font-size: ${params.bodySizePx}px;`,
    `  line-height: ${params.lineHeight};`,
    '}',
  ].join('\n');
}
