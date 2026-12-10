export interface WeightedAvgResult { count: number; totalWeight: number; weightedSum: number; weightedMean: number; }
export function computeWeightedAverage(raw: string): WeightedAvgResult {
  const rows = raw.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  let totalWeight = 0; let weightedSum = 0; let count = 0;
  for (const row of rows) {
    const parts = row.split(/[,;:\s]+/).map(Number).filter(Number.isFinite);
    if (parts.length >= 2) {
      weightedSum += parts[0] * parts[1];
      totalWeight += parts[1];
      count++;
    }
  }
  return { count, totalWeight, weightedSum, weightedMean: totalWeight !== 0 ? weightedSum / totalWeight : 0 };
}