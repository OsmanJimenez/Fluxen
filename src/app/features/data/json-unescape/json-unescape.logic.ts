export function unescapeJsonString(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  const candidate = trimmed.startsWith('"') && trimmed.endsWith('"') ? trimmed : `"${trimmed}"`;
  const parsed = JSON.parse(candidate);
  if (typeof parsed !== 'string') throw new Error('La entrada no corresponde a una cadena JSON.');
  return parsed;
}
