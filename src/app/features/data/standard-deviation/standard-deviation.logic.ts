import { parseNumberDataset } from '../../../infrastructure/data/csv-helpers';

export interface StdDevReport {
  readonly count: number;
  readonly mean: number;
  readonly populationVariance: number;
  readonly populationStdDev: number;
  readonly sampleVariance: number | null;
  readonly sampleStdDev: number | null;
}

const r4 = (n: number) => Math.round(n * 10000) / 10000;

export function calculateStandardDeviation(rawNumbers: string): StdDevReport {
  const nums = parseNumberDataset(rawNumbers);
  const n = nums.length;
  const mean = nums.reduce((a, b) => a + b, 0) / n;
  const sqDiff = nums.reduce((acc, x) => acc + Math.pow(x - mean, 2), 0);
  const popVar = sqDiff / n;
  const sampleVar = n > 1 ? sqDiff / (n - 1) : null;
  return {
    count: n,
    mean: r4(mean),
    populationVariance: r4(popVar),
    populationStdDev: r4(Math.sqrt(popVar)),
    sampleVariance: sampleVar !== null ? r4(sampleVar) : null,
    sampleStdDev: sampleVar !== null ? r4(Math.sqrt(sampleVar)) : null,
  };
}
