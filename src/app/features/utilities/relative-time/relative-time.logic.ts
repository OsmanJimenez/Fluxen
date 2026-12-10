export function formatRelativeTime(targetIso: string, now = new Date(), locale = 'es') {
  const dt = new Date(targetIso);
  if (isNaN(dt.getTime())) return { label: 'Fecha inválida', diffSeconds: 0 };
  const diffSeconds = Math.round((dt.getTime() - now.getTime()) / 1000);
  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' });
  const abs = Math.abs(diffSeconds);
  if (abs < 60) return { label: rtf.format(diffSeconds, 'second'), diffSeconds };
  if (abs < 3600) return { label: rtf.format(Math.round(diffSeconds / 60), 'minute'), diffSeconds };
  if (abs < 86400) return { label: rtf.format(Math.round(diffSeconds / 3600), 'hour'), diffSeconds };
  if (abs < 2592000) return { label: rtf.format(Math.round(diffSeconds / 86400), 'day'), diffSeconds };
  if (abs < 31536000) return { label: rtf.format(Math.round(diffSeconds / 2592000), 'month'), diffSeconds };
  return { label: rtf.format(Math.round(diffSeconds / 31536000), 'year'), diffSeconds };
}