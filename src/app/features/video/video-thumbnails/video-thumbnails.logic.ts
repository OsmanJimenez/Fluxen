export function computeEvenThumbnailTimes(durationSec: number, count: number): number[] {
  const n = Math.max(2, Math.min(25, Math.floor(count)));
  const dur = Math.max(0.1, durationSec);
  return Array.from({ length: n }, (_, i) => Math.round(((dur * (i + 0.5)) / n) * 100) / 100);
}
