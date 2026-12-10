export function snapToGrid(value: number, grid = 8) {
  const g = Math.max(1, grid);
  const nearest = Math.round(value / g) * g;
  return { nearest, floor: Math.floor(value / g) * g, ceil: Math.ceil(value / g) * g, multiples: Array.from({ length: 12 }, (_, i) => (i + 1) * g) };
}