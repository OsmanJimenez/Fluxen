function gcd(a: number, b: number): number { a = Math.abs(Math.round(a)); b = Math.abs(Math.round(b)); while (b) { [a, b] = [b, a % b]; } return a || 1; }
export function computeResolution(w: number, h: number, diagIn: number) {
  const totalPixels = w * h;
  const g = gcd(w, h);
  const diagPx = Math.hypot(w, h);
  const ppi = diagIn > 0 ? diagPx / diagIn : 0;
  return { totalPixels, megapixels: totalPixels / 1e6, aspectRatio: `${Math.round(w / g)}:${Math.round(h / g)}`, ppi, dotPitchMm: ppi > 0 ? 25.4 / ppi : 0 };
}