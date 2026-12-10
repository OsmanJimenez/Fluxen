const VOID = new Set(['area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr']);
export function formatHtml(html: string): string {
  const tokens = html.replace(/>\s+</g, '><').trim().split(/(<[^>]+>)/g).filter(Boolean);
  let indent = 0; const lines: string[] = [];
  for (const t of tokens) {
    if (t.startsWith('</')) { indent = Math.max(0, indent - 1); lines.push('  '.repeat(indent) + t); }
    else if (t.startsWith('<') && !t.startsWith('<!')) {
      const tag = (t.match(/^<([a-zA-Z0-9-]+)/)?.[1] ?? '').toLowerCase();
      lines.push('  '.repeat(indent) + t);
      if (!t.endsWith('/>') && !VOID.has(tag)) indent++;
    } else if (t.trim()) { lines.push('  '.repeat(indent) + t.trim()); }
  }
  return lines.join('\n');
}