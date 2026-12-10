export function computeVat(mode: 'add' | 'remove', amount: number, ratePct: number) {
  const r = ratePct / 100;
  if (mode === 'add') {
    const tax = amount * r;
    return { net: amount, tax, gross: amount + tax };
  }
  const net = amount / (1 + r);
  return { net, tax: amount - net, gross: amount };
}