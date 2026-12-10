function gcd(x: number, y: number): number { x = Math.abs(Math.round(x)); y = Math.abs(Math.round(y)); while (y) { [x, y] = [y, x % y]; } return x || 1; }
export function simplifyRatio(a: number, b: number) {
  const g = gcd(a, b);
  const sum = a + b;
  return {
    sa: Math.round(a) / g,
    sb: Math.round(b) / g,
    simplified: `${Math.round(a) / g} : ${Math.round(b) / g}`,
    decimal: b !== 0 ? a / b : NaN,
    pctA: sum > 0 ? (a / sum) * 100 : 0,
    pctB: sum > 0 ? (b / sum) * 100 : 0,
  };
}