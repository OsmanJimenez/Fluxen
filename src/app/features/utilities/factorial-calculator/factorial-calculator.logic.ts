export function computeBigFactorial(n: number) {
  const k = Math.max(0, Math.min(2000, Math.floor(n)));
  let acc = 1n;
  for (let i = 2n; i <= BigInt(k); i++) acc *= i;
  const value = acc.toString();
  let trailingZeros = 0;
  for (let p = 5; p <= k; p *= 5) trailingZeros += Math.floor(k / p);
  return { value, digits: value.length, trailingZeros };
}