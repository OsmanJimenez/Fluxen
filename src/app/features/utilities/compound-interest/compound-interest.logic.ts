export interface CompoundResult { finalAmount: number; totalContributed: number; totalInterest: number; }
export function computeCompoundInterest(principal: number, monthly: number, annualRatePct: number, years: number, n = 12): CompoundResult {
  const r = annualRatePct / 100;
  const totalContributed = principal + monthly * 12 * years;
  if (r === 0) return { finalAmount: totalContributed, totalContributed, totalInterest: 0 };
  const compoundPrincipal = principal * Math.pow(1 + r / n, n * years);
  const rm = Math.pow(1 + r / n, n / 12) - 1;
  const months = Math.round(years * 12);
  const compoundMonthly = monthly > 0 ? monthly * ((Math.pow(1 + rm, months) - 1) / rm) : 0;
  const finalAmount = compoundPrincipal + compoundMonthly;
  return { finalAmount, totalContributed, totalInterest: finalAmount - totalContributed };
}