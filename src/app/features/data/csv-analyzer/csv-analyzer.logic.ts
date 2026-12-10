import { computePercentile, inferColumnKind, parseCsvTable } from '../../../infrastructure/data/csv-helpers';

export interface CsvColumnProfile {
  readonly name: string;
  readonly kind: 'number' | 'boolean' | 'date' | 'string';
  readonly nonEmpty: number;
  readonly missing: number;
  readonly unique: number;
  readonly mean: number | null;
  readonly median: number | null;
  readonly min: number | null;
  readonly max: number | null;
  readonly outlierCount: number;
}

export function analyzeCsvColumns(rawCsv: string): { rowCount: number; profiles: readonly CsvColumnProfile[] } {
  const table = parseCsvTable(rawCsv);
  const profiles: CsvColumnProfile[] = table.headers.map((name, colIdx) => {
    const vals = table.rows.map((r) => (r[colIdx] ?? '').trim());
    const nonEmptyVals = vals.filter(Boolean);
    const kind = inferColumnKind(vals);
    let mean: number | null = null;
    let median: number | null = null;
    let min: number | null = null;
    let max: number | null = null;
    let outlierCount = 0;

    if (kind === 'number' && nonEmptyVals.length > 0) {
      const nums = nonEmptyVals.map(Number).sort((a, b) => a - b);
      mean = Math.round((nums.reduce((a, b) => a + b, 0) / nums.length) * 100) / 100;
      median = Math.round(computePercentile(nums, 50) * 100) / 100;
      min = nums[0];
      max = nums[nums.length - 1];
      const q1 = computePercentile(nums, 25);
      const q3 = computePercentile(nums, 75);
      const iqr = q3 - q1;
      outlierCount = nums.filter((n) => n < q1 - 1.5 * iqr || n > q3 + 1.5 * iqr).length;
    }

    return {
      name: name || `Col ${colIdx + 1}`,
      kind,
      nonEmpty: nonEmptyVals.length,
      missing: vals.length - nonEmptyVals.length,
      unique: new Set(nonEmptyVals).size,
      mean,
      median,
      min,
      max,
      outlierCount,
    };
  });
  return { rowCount: table.rows.length, profiles };
}
