export function computeInflation(amount: number, annualPct: number, years: number) {
  const factor = Math.pow(1 + annualPct / 100, years);
  return { futureCost: amount * factor, purchasingPower: factor > 0 ? amount / factor : 0, cumulativePct: (factor - 1) * 100 };
}