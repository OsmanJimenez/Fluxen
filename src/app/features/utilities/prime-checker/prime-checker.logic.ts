export function isPrimeNumber(n: number): boolean {
  if (!Number.isInteger(n) || n < 2) return false;
  if (n === 2 || n === 3) return true;
  if (n % 2 === 0 || n % 3 === 0) return false;
  for (let i = 5; i * i <= n; i += 6) {
    if (n % i === 0 || n % (i + 2) === 0) return false;
  }
  return true;
}
export function factorizePrime(n: number): number[] {
  const out: number[] = [];
  let v = Math.floor(Math.abs(n));
  if (v < 2) return out;
  while (v % 2 === 0) { out.push(2); v /= 2; }
  for (let d = 3; d * d <= v; d += 2) {
    while (v % d === 0) { out.push(d); v /= d; }
  }
  if (v > 1) out.push(v);
  return out;
}
export function analyzePrime(n: number) {
  const k = Math.floor(n);
  const isPrime = isPrimeNumber(k);
  const factors = factorizePrime(k);
  let nextPrime = Math.max(2, k + 1);
  while (!isPrimeNumber(nextPrime)) nextPrime++;
  return { isPrime, factors, factorization: factors.length ? factors.join(' × ') : String(k), nextPrime };
}