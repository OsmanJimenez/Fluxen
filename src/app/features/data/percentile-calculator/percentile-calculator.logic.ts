import { computePercentile, parseNumberDataset } from '../../../infrastructure/data/csv-helpers';

export interface PercentileReport {
  readonly count: number;
  readonly q1: number;
  readonly median: number;
  readonly q3: number;
  readonly iqr: number;
  readonly p10: number;
  readonly p90: number;
  readonly p95: number;
  readonly p99: number;
  readonly customValue: number;
}

const r2 = (n: number) => Math.round(n * 10000) / 10000;

export function calculatePercentiles(rawNumbers: string, customP = 90): PercentileReport {
  const sorted = parseNumberDataset(rawNumbers).sort((a, b) => a - b);
  const q1 = computePercentile(sorted, 25);
  const median = computePercentile(sorted, 50);
  const q3 = computePercentile(sorted, 75);
  return {
    count: sorted.length,
    q1: r2(q1),
    median: r2(median),
    q3: r2(q3),
    iqr: r2(q3 - q1),
    p10: r2(computePercentile(sorted, 10)),
    p90: r2(computePercentile(sorted, 90)),
    p95: r2(computePercentile(sorted, 95)),
    p99: r2(computePercentile(sorted, 99)),
    customValue: r2(computePercentile(sorted, customP)),
  };
}
