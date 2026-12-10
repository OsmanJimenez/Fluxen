export function computeCountdownParts(targetIso: string, now = new Date()) {
  const target = new Date(targetIso);
  if (isNaN(target.getTime())) return { past: false, days: 0, hours: 0, minutes: 0, seconds: 0, label: 'Fecha inválida' };
  const diffMs = target.getTime() - now.getTime();
  const past = diffMs < 0;
  const totalSec = Math.floor(Math.abs(diffMs) / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;
  return { past, days, hours, minutes, seconds, label: `${days}d ${String(hours).padStart(2,'0')}h ${String(minutes).padStart(2,'0')}m ${String(seconds).padStart(2,'0')}s` };
}