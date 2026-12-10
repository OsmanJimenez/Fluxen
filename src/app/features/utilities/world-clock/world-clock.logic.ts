export const WORLD_CITIES = [
  { city: 'UTC', zone: 'UTC' },
  { city: 'Nueva York', zone: 'America/New_York' },
  { city: 'Bogotá', zone: 'America/Bogota' },
  { city: 'Ciudad de México', zone: 'America/Mexico_City' },
  { city: 'Los Ángeles', zone: 'America/Los_Angeles' },
  { city: 'Londres', zone: 'Europe/London' },
  { city: 'Madrid', zone: 'Europe/Madrid' },
  { city: 'Tokio', zone: 'Asia/Tokyo' },
  { city: 'Sídney', zone: 'Australia/Sydney' },
] as const;

export function getWorldClockSnapshot(now = new Date()) {
  return WORLD_CITIES.map((c) => ({
    ...c,
    time: new Intl.DateTimeFormat('es-ES', { timeZone: c.zone, hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).format(now),
    date: new Intl.DateTimeFormat('es-ES', { timeZone: c.zone, weekday: 'short', day: '2-digit', month: 'short' }).format(now),
  }));
}