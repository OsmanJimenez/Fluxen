export function convertTimestampInput(raw: string) {
  const s = raw.trim();
  const dt = /^-?\d+$/.test(s) ? new Date(s.length >= 13 ? Number(s) : Number(s) * 1000) : new Date(s);
  if (isNaN(dt.getTime())) return { valid: false, unixSec: '-', unixMs: '-', iso: 'Inválida', utc: '-' };
  return { valid: true, unixSec: String(Math.floor(dt.getTime() / 1000)), unixMs: String(dt.getTime()), iso: dt.toISOString(), utc: dt.toUTCString() };
}