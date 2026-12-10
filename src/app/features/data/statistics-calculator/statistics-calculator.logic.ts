import { computePercentile, parseNumberDataset } from '../../../infrastructure/data/csv-helpers';

export interface FullStatsReport {
  readonly count: number;
  readonly sum: number;
  readonly min: number;
  readonly max: number;
  readonly range: number;
  readonly mean: number;
  readonly median: number;
  readonly modes: readonly number[];
  readonly stdDevSample: number | null;
}

const r4 = (n: number) => Math.round(n * 10000) / 10000;

export function calculateDescriptiveStats(rawNumbers: string): FullStatsReport {
  const nums = parseNumberDataset(rawNumbers);
  const sorted = [...nums].sort((a, b) => a - b);
  const n = sorted.length;
  const sum = sorted.reduce((a, b) => a + b, 0);
  const mean = sum / n;
  const median = computePercentile(sorted, 50);

  const freq = new Map<number, number>();
  let maxFreq = 0;
  for (const x of sorted) {
    const next = (freq.get(x) ?? 0) + 1;
    freq.set(x, next);
    if (next > maxFreq) maxFreq = next;
  }
  const modes = maxFreq > 1 ? Array.from(freq.entries()).filter(([, c]) => c === maxFreq).map(([v]) => v) : [];
  const sqDiff = sorted.reduce((acc, x) => acc + Math.pow(x - mean, 2), 0);

  return {
    count: n,
    sum: r4(sum),
    min: sorted[0],
    max: sorted[n - 1],
    range: r4(sorted[n - 1] - sorted[0]),
    mean: r4(mean),
    median: r4(median),
    modes,
    stdDevSample: n > 1 ? r4(Math.sqrt(sqDiff / (n - 1))) : null,
  };
}
