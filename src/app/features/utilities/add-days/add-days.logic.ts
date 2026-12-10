const DAYS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
export function shiftDateByDays(isoDate: string, deltaDays: number) {
  const [y, m, d] = isoDate.split('-').map(Number);
  if (!y || !m || !d) return { isoDate: 'Inválida', weekday: '-' };
  const dt = new Date(Date.UTC(y, m - 1, d + Math.trunc(deltaDays)));
  return { isoDate: dt.toISOString().slice(0, 10), weekday: DAYS[dt.getUTCDay()] };
}