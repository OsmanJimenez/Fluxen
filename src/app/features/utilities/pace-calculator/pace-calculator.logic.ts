function fmtSec(totalSec: number): string {
  if (!Number.isFinite(totalSec) || totalSec <= 0) return '0:00';
  const s = Math.round(totalSec);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  return h > 0 ? `${h}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}` : `${m}:${String(sec).padStart(2, '0')}`;
}
export function computeRunningPace(distanceKm: number, minutes: number, seconds: number) {
  const totalSec = minutes * 60 + seconds;
  if (distanceKm <= 0 || totalSec <= 0) return { pacePerKm: '0:00', pacePerMile: '0:00', speedKmh: 0, marathonEst: '0:00' };
  const secPerKm = totalSec / distanceKm;
  return {
    pacePerKm: fmtSec(secPerKm),
    pacePerMile: fmtSec(secPerKm * 1.609344),
    speedKmh: (distanceKm / totalSec) * 3600,
    marathonEst: fmtSec(secPerKm * 42.195),
  };
}