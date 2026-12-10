export function computeDiscount(price: number, d1Pct: number, d2Pct = 0) {
  const after1 = price * (1 - d1Pct / 100);
  const finalPrice = after1 * (1 - d2Pct / 100);
  const savings = price - finalPrice;
  const effectivePct = price > 0 ? (savings / price) * 100 : 0;
  return { finalPrice, savings, effectivePct };
}