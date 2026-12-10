export function extractMarkdownLinks(md: string): string {
  const matches = Array.from(md.matchAll(/(!?)\[([^\]]*)\]\(([^)\s]+)[^)]*\)/g));
  return matches.map((m) => `${m[1] ? '[IMG]' : '[LINK]'} ${m[2] || '(sin texto)'} -> ${m[3]}`).join('\n');
}
