export function computeRuleOf72(ratePct: number) {
  if (ratePct <= 0) return { approxYears: Infinity, exactYears: Infinity };
  return { approxYears: 72 / ratePct, exactYears: Math.log(2) / Math.log(1 + ratePct / 100) };
}