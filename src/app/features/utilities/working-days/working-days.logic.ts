export function computeWorkingDays(startIso: string, endIso: string, holidaysRaw = '') {
  const a = new Date(startIso + 'T00:00:00Z');
  const b = new Date(endIso + 'T00:00:00Z');
  if (isNaN(a.getTime()) || isNaN(b.getTime()) || a > b) return { workingDays: 0, weekendDays: 0, excludedHolidays: 0 };
  const holidaySet = new Set((holidaysRaw.match(/\d{4}-\d{2}-\d{2}/g) ?? []));
  let workingDays = 0; let weekendDays = 0; let excludedHolidays = 0;
  for (let t = a.getTime(); t <= b.getTime(); t += 86400000) {
    const dt = new Date(t);
    const dow = dt.getUTCDay();
    const iso = dt.toISOString().slice(0, 10);
    if (dow === 0 || dow === 6) weekendDays++;
    else if (holidaySet.has(iso)) excludedHolidays++;
    else workingDays++;
  }
  return { workingDays, weekendDays, excludedHolidays };
}