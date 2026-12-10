export function formatDateStandard(raw: string) {
  const trimmed = raw.trim();
  const dt = /^\d{10,13}$/.test(trimmed) ? new Date(trimmed.length === 10 ? Number(trimmed) * 1000 : Number(trimmed)) : new Date(trimmed);
  if (isNaN(dt.getTime())) return { isoUtc: 'Inválida', rfc2822: 'Inválida', unixSec: '-', unixMs: '-', sql: 'Inválida' };
  const isoUtc = dt.toISOString();
  return { isoUtc, rfc2822: dt.toUTCString(), unixSec: String(Math.floor(dt.getTime() / 1000)), unixMs: String(dt.getTime()), sql: isoUtc.slice(0, 19).replace('T', ' ') };
}