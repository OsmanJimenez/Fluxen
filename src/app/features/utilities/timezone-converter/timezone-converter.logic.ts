export const COMMON_ZONES = ['UTC', 'America/New_York', 'America/Bogota', 'America/Mexico_City', 'America/Los_Angeles', 'Europe/London', 'Europe/Madrid', 'Asia/Tokyo', 'Australia/Sydney'] as const;
export function convertTimeZones(isoLocal: string) {
  const dt = new Date(isoLocal);
  if (isNaN(dt.getTime())) return [];
  return COMMON_ZONES.map((zone) => ({
    zone,
    formatted: new Intl.DateTimeFormat('es-ES', { timeZone: zone, dateStyle: 'medium', timeStyle: 'medium' }).format(dt),
  }));
}