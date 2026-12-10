export function computeTip(amount: number, tipPct: number, split = 1) {
  const tip = amount * (tipPct / 100);
  const total = amount + tip;
  return { tip, total, perPerson: total / Math.max(1, split) };
}