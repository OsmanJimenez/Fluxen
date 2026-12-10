export function computeSip(monthly: number, annualReturnPct: number, years: number) {
  const n = Math.round(years * 12);
  const invested = monthly * n;
  const i = annualReturnPct / 100 / 12;
  const futureValue = i === 0 ? invested : monthly * ((Math.pow(1 + i, n) - 1) / i) * (1 + i);
  return { invested, futureValue, gain: futureValue - invested };
}