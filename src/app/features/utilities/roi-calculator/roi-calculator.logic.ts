export function computeRoi(invested: number, returned: number, years: number) {
  if (invested <= 0) return { netProfit: 0, roiPct: 0, annualizedPct: 0 };
  const netProfit = returned - invested;
  const roiPct = (netProfit / invested) * 100;
  const annualizedPct = years > 0 && returned >= 0 ? (Math.pow(returned / invested, 1 / years) - 1) * 100 : 0;
  return { netProfit, roiPct, annualizedPct };
}