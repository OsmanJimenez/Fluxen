const TRACKING = new Set(['fbclid','gclid','dclid','msclkid','yclid','mc_cid','mc_eid','igshid','ref_src','ref_url']);
export function cleanTrackingUrl(raw: string): string {
  const s = raw.trim();
  if (!s) return '';
  const u = new URL(s);
  for (const key of [...u.searchParams.keys()]) {
    if (key.toLowerCase().startsWith('utm_') || TRACKING.has(key.toLowerCase())) u.searchParams.delete(key);
  }
  return u.toString();
}