import { secureRandomInt } from '../../../infrastructure/security/csprng';
export function generateRandomNumbers(min: number, max: number, count: number, unique: boolean, sorted: boolean): number[] {
  const lo = Math.min(Math.trunc(min), Math.trunc(max));
  const hi = Math.max(Math.trunc(min), Math.trunc(max));
  const n = Math.max(1, Math.min(500, Math.floor(count)));
  let out: number[];
  if (unique) {
    const span = hi - lo + 1;
    const take = Math.min(n, span);
    const set = new Set<number>();
    while (set.size < take) set.add(secureRandomInt(lo, hi));
    out = [...set];
  } else {
    out = Array.from({ length: n }, () => secureRandomInt(lo, hi));
  }
  return sorted ? out.sort((a, b) => a - b) : out;
}