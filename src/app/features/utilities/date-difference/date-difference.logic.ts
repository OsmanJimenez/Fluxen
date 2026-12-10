export function computeDateDiff(startIso: string, endIso: string) {
  const a = new Date(startIso + 'T00:00:00Z');
  const b = new Date(endIso + 'T00:00:00Z');
  if (isNaN(a.getTime()) || isNaN(b.getTime())) return { days: 0, weeks: 0, businessDays: 0 };
  const lo = a <= b ? a : b; const hi = a <= b ? b : a;
  const days = Math.round((hi.getTime() - lo.getTime()) / 86400000);
  let businessDays = 0;
  for (let i = 0; i < days; i++) {
    const dow = new Date(lo.getTime() + i * 86400000).getUTCDay();
    if (dow !== 0 && dow !== 6) businessDays++;
  }
  return { days, weeks: days / 7, businessDays };
}