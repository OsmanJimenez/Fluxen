export function slugifyHeading(title: string): string {
  return title
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

export function generateMarkdownToc(md: string): string {
  const lines = md.replace(/\r\n?/g, '\n').split('\n');
  const toc: string[] = [];
  for (const line of lines) {
    const m = /^(#{1,6})\s+(.+)$/.exec(line.trim());
    if (!m) continue;
    const depth = m[1].length - 1;
    const title = m[2].trim();
    toc.push(`${'  '.repeat(depth)}- [${title}](#${slugifyHeading(title)})`);
  }
  return toc.join('\n');
}
