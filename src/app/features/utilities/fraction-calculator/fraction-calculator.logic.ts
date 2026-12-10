function gcd(a: number, b: number): number { a = Math.abs(Math.trunc(a)); b = Math.abs(Math.trunc(b)); while (b) { [a, b] = [b, a % b]; } return a || 1; }
export function computeFraction(n1: number, d1: number, op: '+' | '-' | '*' | '/', n2: number, d2: number) {
  if (d1 === 0 || d2 === 0 || (op === '/' && n2 === 0)) return { num: 0, den: 1, simplified: 'Indefinido', mixed: 'Indefinido', decimal: NaN };
  let num = 0; let den = 1;
  if (op === '+') { num = n1 * d2 + n2 * d1; den = d1 * d2; }
  else if (op === '-') { num = n1 * d2 - n2 * d1; den = d1 * d2; }
  else if (op === '*') { num = n1 * n2; den = d1 * d2; }
  else { num = n1 * d2; den = d1 * n2; }
  if (den < 0) { num = -num; den = -den; }
  const g = gcd(num, den);
  num /= g; den /= g;
  const whole = Math.trunc(num / den);
  const rem = Math.abs(num % den);
  const mixed = rem === 0 ? String(whole) : whole === 0 ? `${num}/${den}` : `${whole} ${rem}/${den}`;
  return { num, den, simplified: den === 1 ? String(num) : `${num}/${den}`, mixed, decimal: num / den };
}