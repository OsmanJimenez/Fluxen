export interface LoanYearRow { year: number; principalPaid: number; interestPaid: number; balance: number; }
export function computeLoanSchedule(principal: number, annualRatePct: number, years: number) {
  const n = Math.round(years * 12);
  if (principal <= 0 || n <= 0) return { monthlyPayment: 0, totalPayment: 0, totalInterest: 0, yearly: [] as LoanYearRow[] };
  const r = annualRatePct / 100 / 12;
  const monthlyPayment = r === 0 ? principal / n : (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  let bal = principal;
  const yearly: LoanYearRow[] = [];
  for (let y = 1; y <= Math.ceil(years); y++) {
    let pSum = 0; let iSum = 0;
    for (let m = 0; m < 12 && bal > 0.005; m++) {
      const interest = bal * r;
      const p = Math.min(bal, monthlyPayment - interest);
      bal = Math.max(0, bal - p);
      pSum += p; iSum += interest;
    }
    yearly.push({ year: y, principalPaid: pSum, interestPaid: iSum, balance: bal });
  }
  const totalPayment = monthlyPayment * n;
  return { monthlyPayment, totalPayment, totalInterest: totalPayment - principal, yearly };
}