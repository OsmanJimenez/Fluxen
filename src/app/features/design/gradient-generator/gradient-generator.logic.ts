export type GradientKind = 'linear' | 'radial' | 'conic';

export interface GradientStop {
  readonly id: string;
  readonly color: string;
  readonly position: number;
}

export interface GradientConfig {
  readonly kind: GradientKind;
  readonly angleDeg: number;
  readonly stops: readonly GradientStop[];
}

export interface GradientPreset {
  readonly name: string;
  readonly kind: GradientKind;
  readonly angleDeg: number;
  readonly stops: ReadonlyArray<{ color: string; position: number }>;
}

export const GRADIENT_PRESETS: readonly GradientPreset[] = [
  {
    name: 'Oceánico',
    kind: 'linear',
    angleDeg: 135,
    stops: [
      { color: '#0ea5e9', position: 0 },
      { color: '#2563eb', position: 52 },
      { color: '#1e1b4b', position: 100 },
    ],
  },
  {
    name: 'Atardecer',
    kind: 'linear',
    angleDeg: 120,
    stops: [
      { color: '#f97316', position: 0 },
      { color: '#ec4899', position: 55 },
      { color: '#7c3aed', position: 100 },
    ],
  },
  {
    name: 'Esmeralda',
    kind: 'radial',
    angleDeg: 0,
    stops: [
      { color: '#34d399', position: 0 },
      { color: '#059669', position: 55 },
      { color: '#064e3b', position: 100 },
    ],
  },
  {
    name: 'Prisma Cónico',
    kind: 'conic',
    angleDeg: 45,
    stops: [
      { color: '#3b82f6', position: 0 },
      { color: '#10b981', position: 33 },
      { color: '#f59e0b', position: 66 },
      { color: '#3b82f6', position: 100 },
    ],
  },
];

export function clampStopPosition(position: number): number {
  if (!Number.isFinite(position)) return 0;
  return Math.max(0, Math.min(100, Math.round(position)));
}

export function buildGradientValue(config: GradientConfig): string {
  if (config.stops.length < 2) {
    throw new Error('Un gradiente requiere al menos 2 paradas de color.');
  }
  const angle = ((Math.round(config.angleDeg) % 360) + 360) % 360;
  const sorted = [...config.stops].sort((a, b) => a.position - b.position);
  const stopList = sorted.map((s) => `${s.color} ${clampStopPosition(s.position)}%`).join(', ');

  if (config.kind === 'radial') {
    return `radial-gradient(circle at center, ${stopList})`;
  }
  if (config.kind === 'conic') {
    return `conic-gradient(from ${angle}deg at center, ${stopList})`;
  }
  return `linear-gradient(${angle}deg, ${stopList})`;
}

export function buildGradientCss(config: GradientConfig): string {
  const value = buildGradientValue(config);
  return `background: ${value};`;
}
