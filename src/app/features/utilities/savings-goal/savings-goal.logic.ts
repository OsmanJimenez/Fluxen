export function computeSavingsGoal(goal: number, current: number, monthly: number, annualRatePct: number) {
  if (current >= goal) return { months: 0, totalContributed: current, interestEarned: 0 };
  if (monthly <= 0 && annualRatePct <= 0) return { months: Infinity, totalContributed: current, interestEarned: 0 };
  const r = annualRatePct / 100 / 12;
  let bal = current; let months = 0; let contributed = current;
  while (bal < goal && months < 1200) {
    bal = bal * (1 + r) + monthly;
    contributed += monthly;
    months++;
  }
  return { months, totalContributed: contributed, interestEarned: Math.max(0, bal - contributed) };
}