export interface DpiMetrics {
  readonly ppi: number;
  readonly dotPitchMm: number;
  readonly megapixels: number;
  readonly densityClass: string;
  readonly printAt72Cm: string;
  readonly printAt150Cm: string;
  readonly printAt300Cm: string;
}

export function calculateDpiMetrics(widthPx: number, heightPx: number, diagonalInches: number): DpiMetrics {
  if (!Number.isFinite(widthPx) || !Number.isFinite(heightPx) || !Number.isFinite(diagonalInches) || widthPx <= 0 || heightPx <= 0 || diagonalInches <= 0) {
    throw new Error('Resolución y diagonal deben ser valores numéricos mayores a cero.');
  }
  const diagPx = Math.hypot(widthPx, heightPx);
  const ppi = diagPx / diagonalInches;
  const dotPitchMm = 25.4 / ppi;
  const megapixels = (widthPx * heightPx) / 1_000_000;
  const densityClass = ppi >= 300 ? 'Ultra Retina (≥300 PPI)' : ppi >= 200 ? 'Retina / HiDPI (≥200 PPI)' : ppi >= 110 ? 'Estándar HD' : 'Baja densidad';

  const toCm = (dpi: number) => `${((widthPx / dpi) * 2.54).toFixed(1)} × ${((heightPx / dpi) * 2.54).toFixed(1)} cm`;
  return {
    ppi: Number(ppi.toFixed(1)),
    dotPitchMm: Number(dotPitchMm.toFixed(4)),
    megapixels: Number(megapixels.toFixed(2)),
    densityClass,
    printAt72Cm: toCm(72),
    printAt150Cm: toCm(150),
    printAt300Cm: toCm(300),
  };
}
