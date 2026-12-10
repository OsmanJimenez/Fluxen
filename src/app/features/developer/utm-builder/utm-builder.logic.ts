export function buildUtmUrl(base: string, source: string, medium: string, campaign: string, term = '', content = ''): string {
  try {
    const u = new URL(base.trim());
    if (source) u.searchParams.set('utm_source', source);
    if (medium) u.searchParams.set('utm_medium', medium);
    if (campaign) u.searchParams.set('utm_campaign', campaign);
    if (term) u.searchParams.set('utm_term', term);
    if (content) u.searchParams.set('utm_content', content);
    return u.toString();
  } catch { return 'URL base inválida'; }
}