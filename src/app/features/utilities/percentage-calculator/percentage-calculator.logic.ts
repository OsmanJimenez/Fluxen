export interface PercentageOfResult {
  readonly value: number;
  readonly added: number;
  readonly subtracted: number;
  readonly formula: string;
}

export function calculatePercentOf(percent: number, base: number): PercentageOfResult {
  if (!Number.isFinite(percent) || !Number.isFinite(base)) {
    throw new Error('Los valores ingresados deben ser números finitos.');
  }
  const value = (base * percent) / 100;
  return {
    value,
    added: base + value,
    subtracted: base - value,
    formula: `(${base} × ${percent}) / 100`,
  };
}

export function calculateWhatPercent(part: number, total: number): number {
  if (!Number.isFinite(part) || !Number.isFinite(total)) {
    throw new Error('Los valores deben ser números finitos.');
  }
  if (total === 0) {
    throw new Error('El total no puede ser cero.');
  }
  return (part / total) * 100;
}

export function calculatePercentChange(fromValue: number, toValue: number): { delta: number; percentChange: number } {
  if (!Number.isFinite(fromValue) || !Number.isFinite(toValue)) {
    throw new Error('Los valores deben ser números finitos.');
  }
  if (fromValue === 0) {
    throw new Error('El valor inicial no puede ser cero para calcular cambio porcentual.');
  }
  const delta = toValue - fromValue;
  return { delta, percentChange: (delta / fromValue) * 100 };
}
