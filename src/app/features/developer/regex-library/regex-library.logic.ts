export const REGEX_PATTERNS = [
  { name: 'Email (básico)', pattern: '^[\\w.%+-]+@[\\w.-]+\\.[A-Za-z]{2,}$', sample: 'ada@fluxen.dev' },
  { name: 'URL HTTP/HTTPS', pattern: 'https?:\\/\\/[^\\s/$.?#].[^\\s]*', sample: 'https://fluxen.app/docs' },
  { name: 'UUID v4', pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$', sample: '550e8400-e29b-41d4-a716-446655440000' },
  { name: 'Fecha ISO (YYYY-MM-DD)', pattern: '^\\d{4}-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12]\\d|3[01])$', sample: '2026-12-10' },
  { name: 'Color HEX (#RGB / #RRGGBB)', pattern: '^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$', sample: '#0f172a' },
  { name: 'IPv4', pattern: '^(?:(?:25[0-5]|2[0-4]\\d|[01]?\\d\\d?)\\.){3}(?:25[0-5]|2[0-4]\\d|[01]?\\d\\d?)$', sample: '192.168.1.1' },
  { name: 'Slug URL', pattern: '^[a-z0-9]+(?:-[a-z0-9]+)*$', sample: 'fluxen-toolkit-2026' },
] as const;
export function filterRegexLibrary(q: string) {
  const s = q.trim().toLowerCase();
  return s ? REGEX_PATTERNS.filter((p) => p.name.toLowerCase().includes(s) || p.pattern.toLowerCase().includes(s)) : [...REGEX_PATTERNS];
}