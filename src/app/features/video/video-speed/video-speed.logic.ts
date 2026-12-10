export function computeAdjustedDuration(originalSeconds: number, rate: number): number {
  const safeRate = Math.max(0.25, Math.min(4, rate));
  return Math.round((Math.max(0, originalSeconds) / safeRate) * 100) / 100;
}
