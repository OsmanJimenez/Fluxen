export function computeExponentAndRoot(base: number, n: number) {
  const power = Math.pow(base, n);
  let nthRoot: number;
  if (n === 0) nthRoot = NaN;
  else if (base < 0 && Number.isInteger(n) && Math.abs(n) % 2 === 1) nthRoot = -Math.pow(-base, 1 / n);
  else nthRoot = Math.pow(base, 1 / n);
  return { power, nthRoot };
}