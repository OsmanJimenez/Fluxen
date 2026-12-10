export function generateGitBranchName(prefix: string, ticket: string, title: string): string {
  const slug = title.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 48);
  const t = ticket.trim().toUpperCase().replace(/[^A-Z0-9-]/g, '');
  return [prefix, [t, slug].filter(Boolean).join('-')].filter(Boolean).join('/');
}