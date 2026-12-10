export function solveQuadratic(a: number, b: number, c: number) {
  if (a === 0) return { discriminant: NaN, x1: b !== 0 ? String(-c / b) : 'N/A', x2: 'Lineal', vertexX: NaN, vertexY: NaN };
  const d = b * b - 4 * a * c;
  const vx = -b / (2 * a);
  const vy = a * vx * vx + b * vx + c;
  if (d >= 0) {
    const s = Math.sqrt(d);
    return { discriminant: d, x1: String(Number(((-b + s) / (2 * a)).toFixed(6))), x2: String(Number(((-b - s) / (2 * a)).toFixed(6))), vertexX: vx, vertexY: vy };
  }
  const real = Number((-b / (2 * a)).toFixed(4));
  const imag = Number((Math.sqrt(-d) / Math.abs(2 * a)).toFixed(4));
  return { discriminant: d, x1: `${real} + ${imag}i`, x2: `${real} - ${imag}i`, vertexX: vx, vertexY: vy };
}