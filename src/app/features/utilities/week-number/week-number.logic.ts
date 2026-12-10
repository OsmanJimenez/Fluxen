export function computeIsoWeekInfo(isoDate: string) {
  const dt = new Date(isoDate + 'T00:00:00Z');
  if (isNaN(dt.getTime())) return { isoYear: 0, isoWeek: 0, dayOfYear: 0, weekStart: '-', weekEnd: '-' };
  const jan1 = new Date(Date.UTC(dt.getUTCFullYear(), 0, 1));
  const dayOfYear = Math.floor((dt.getTime() - jan1.getTime()) / 86400000) + 1;
  const dow = dt.getUTCDay() || 7; // 1=Mon..7=Sun
  const thursday = new Date(dt.getTime() + (4 - dow) * 86400000);
  const isoYear = thursday.getUTCFullYear();
  const yearStart = new Date(Date.UTC(isoYear, 0, 1));
  const isoWeek = Math.ceil(((thursday.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
  const weekStart = new Date(dt.getTime() - (dow - 1) * 86400000).toISOString().slice(0, 10);
  const weekEnd = new Date(dt.getTime() + (7 - dow) * 86400000).toISOString().slice(0, 10);
  return { isoYear, isoWeek, dayOfYear, weekStart, weekEnd };
}