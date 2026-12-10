export function buildQueryString(baseUrl: string, rawPairs: string): string {
  const params = new URLSearchParams();
  for (const line of rawPairs.split(/\r?\n/)) {
    const idx = line.indexOf('=');
    if (idx > 0) params.append(line.slice(0, idx).trim(), line.slice(idx + 1).trim());
  }
  const qs = params.toString();
  if (!baseUrl.trim()) return qs ? '?' + qs : '';
  return qs ? `${baseUrl.replace(/\?$/, '')}?${qs}` : baseUrl;
}