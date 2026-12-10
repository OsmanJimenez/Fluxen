function gcd2(a: number, b: number): number { a = Math.abs(a); b = Math.abs(b); while (b) { [a, b] = [b, a % b]; } return a; }
function lcm2(a: number, b: number): number { if (a === 0 || b === 0) return 0; return Math.abs((a / gcd2(a, b)) * b); }
export function computeGcdLcm(raw: string) {
  const nums = (raw.match(/-?\d+/g) ?? []).map((s) => Math.abs(parseInt(s, 10))).filter((n) => Number.isFinite(n) && n > 0);
  if (nums.length === 0) return { gcd: 0, lcm: 0, count: 0 };
  const gcd = nums.reduce((a, b) => gcd2(a, b));
  const lcm = nums.reduce((a, b) => lcm2(a, b));
  return { gcd, lcm, count: nums.length };
}