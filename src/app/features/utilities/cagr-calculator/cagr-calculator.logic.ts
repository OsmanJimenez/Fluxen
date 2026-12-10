export interface CagrResult { cagrPct: number; totalGrowthPct: number; absoluteGain: number; }
export function computeCagr(startVal: number, endVal: number, years: number): CagrResult {
  if (startVal <= 0 || endVal < 0 || years <= 0) return { cagrPct: 0, totalGrowthPct: 0, absoluteGain: 0 };
  const cagrPct = (Math.pow(endVal / startVal, 1 / years) - 1) * 100;
  return { cagrPct, totalGrowthPct: ((endVal - startVal) / startVal) * 100, absoluteGain: endVal - startVal };
}