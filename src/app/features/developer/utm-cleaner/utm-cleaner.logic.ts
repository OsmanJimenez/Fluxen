export function stripUtmParams(raw: string): string {
  try {
    const u = new URL(raw.trim());
    for (const k of [...u.searchParams.keys()]) { if (k.toLowerCase().startsWith('utm_')) u.searchParams.delete(k); }
    return u.toString();
  } catch { return raw; }
}