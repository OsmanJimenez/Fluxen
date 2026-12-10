export function computeMortgage(homePrice: number, downPct: number, annualRatePct: number, years: number, annualTax = 0) {
  const downPayment = homePrice * (downPct / 100);
  const loanAmount = Math.max(0, homePrice - downPayment);
  const n = Math.round(years * 12);
  const r = annualRatePct / 100 / 12;
  const principalAndInterest = n <= 0 ? 0 : r === 0 ? loanAmount / n : (loanAmount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  const monthlyTax = annualTax / 12;
  const totalInterest = principalAndInterest * n - loanAmount;
  return { downPayment, loanAmount, principalAndInterest, monthlyTax, totalMonthly: principalAndInterest + monthlyTax, totalInterest };
}