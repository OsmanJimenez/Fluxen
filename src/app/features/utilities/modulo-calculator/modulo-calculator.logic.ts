export function computeModulo(a: number, b: number) {
  if (b === 0) return { modulo: NaN, remainder: NaN, quotient: NaN };
  const remainder = a % b;
  const absB = Math.abs(b);
  const modulo = ((a % absB) + absB) % absB;
  const quotient = Math.trunc(a / b);
  return { modulo, remainder, quotient };
}