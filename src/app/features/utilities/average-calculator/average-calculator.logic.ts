export interface AverageStats { count: number; sum: number; mean: number; median: number; min: number; max: number; stdDev: number; }
export function computeAverageStats(raw: string): AverageStats {
  const nums = (raw.match(/-?\d+(?:\.\d+)?/g) ?? []).map(Number).filter(Number.isFinite);
  if (nums.length === 0) return { count: 0, sum: 0, mean: 0, median: 0, min: 0, max: 0, stdDev: 0 };
  const sum = nums.reduce((a, b) => a + b, 0);
  const mean = sum / nums.length;
  const sorted = [...nums].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  const median = sorted.length % 2 === 1 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
  const variance = nums.reduce((acc, x) => acc + (x - mean) ** 2, 0) / nums.length;
  return { count: nums.length, sum, mean, median, min: sorted[0], max: sorted[sorted.length - 1], stdDev: Math.sqrt(variance) };
}