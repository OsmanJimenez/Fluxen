export function computeTimeArithmetic(h1: number, m1: number, s1: number, op: '+' | '-', h2: number, m2: number, s2: number) {
  const t1 = h1 * 3600 + m1 * 60 + s1;
  const t2 = h2 * 3600 + m2 * 60 + s2;
  const totalSec = op === '+' ? t1 + t2 : t1 - t2;
  const sign = totalSec < 0 ? '-' : '';
  const abs = Math.abs(Math.round(totalSec));
  const h = Math.floor(abs / 3600);
  const m = Math.floor((abs % 3600) / 60);
  const s = abs % 60;
  return { totalSec, formatted: `${sign}${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`, decimalHours: totalSec / 3600 };
}