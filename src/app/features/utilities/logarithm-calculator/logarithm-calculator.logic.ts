export function computeLogarithms(x: number, base: number) {
  if (x <= 0) return { logBase: NaN, ln: NaN, log10: NaN, log2: NaN };
  const ln = Math.log(x);
  const logBase = base > 0 && base !== 1 ? ln / Math.log(base) : NaN;
  return { logBase, ln, log10: Math.log10(x), log2: Math.log2(x) };
}