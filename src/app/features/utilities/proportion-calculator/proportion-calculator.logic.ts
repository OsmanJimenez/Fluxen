export function solveProportion(a: number, b: number, c: number) {
  if (a === 0) return { x: NaN, scale: NaN };
  return { x: (b * c) / a, scale: c / a };
}