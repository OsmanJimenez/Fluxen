export function parseQueryString(raw: string): Array<{ key: string; value: string }> {
  const s = raw.trim();
  const qIdx = s.indexOf('?');
  const qs = qIdx >= 0 ? s.slice(qIdx + 1).split('#')[0] : s.split('#')[0];
  return Array.from(new URLSearchParams(qs).entries()).map(([key, value]) => ({ key, value }));
}