export const PHI = (1 + Math.sqrt(5)) / 2;
export function computeGoldenScale(base: number) {
  return { major: base / PHI, minor: base - base / PHI, steps: [-1, 0, 1, 2, 3, 4].map((p) => ({ step: p, value: base * Math.pow(PHI, p) })) };
}