export function computeExactAge(birthIso: string, refIso: string) {
  const b = new Date(birthIso + 'T00:00:00Z');
  const r = new Date(refIso + 'T00:00:00Z');
  if (isNaN(b.getTime()) || isNaN(r.getTime()) || b > r) return { years: 0, months: 0, days: 0, totalDays: 0, daysToNextBirthday: 0 };
  let years = r.getUTCFullYear() - b.getUTCFullYear();
  let months = r.getUTCMonth() - b.getUTCMonth();
  let days = r.getUTCDate() - b.getUTCDate();
  if (days < 0) {
    months--;
    const prevMonthEnd = new Date(Date.UTC(r.getUTCFullYear(), r.getUTCMonth(), 0)).getUTCDate();
    days += prevMonthEnd;
  }
  if (months < 0) { years--; months += 12; }
  const totalDays = Math.floor((r.getTime() - b.getTime()) / 86400000);
  let nextB = new Date(Date.UTC(r.getUTCFullYear(), b.getUTCMonth(), b.getUTCDate()));
  if (nextB <= r) nextB = new Date(Date.UTC(r.getUTCFullYear() + 1, b.getUTCMonth(), b.getUTCDate()));
  const daysToNextBirthday = Math.ceil((nextB.getTime() - r.getTime()) / 86400000);
  return { years, months, days, totalDays, daysToNextBirthday };
}