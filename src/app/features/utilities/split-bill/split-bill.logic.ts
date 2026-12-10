export function computeSplitBill(bill: number, tipPct: number, people: number) {
  const n = Math.max(1, Math.floor(people));
  const tipAmount = bill * (tipPct / 100);
  const total = bill + tipAmount;
  return { tipAmount, total, perPerson: total / n, tipPerPerson: tipAmount / n };
}