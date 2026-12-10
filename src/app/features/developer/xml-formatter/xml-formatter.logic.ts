export function formatXml(xml: string): string {
  const tokens = xml.replace(/>\s+</g, '><').trim().split(/(<[^>]+>)/g).filter(Boolean);
  let indent = 0; const lines: string[] = [];
  for (const t of tokens) {
    if (t.startsWith('</')) { indent = Math.max(0, indent - 1); lines.push('  '.repeat(indent) + t); }
    else if (t.startsWith('<') && !t.startsWith('<?') && !t.startsWith('<!')) {
      lines.push('  '.repeat(indent) + t);
      if (!t.endsWith('/>')) indent++;
    } else if (t.trim()) lines.push('  '.repeat(indent) + t.trim());
  }
  return lines.join('\n');
}
export function minifyXml(xml: string): string { return xml.replace(/<!--[\s\S]*?-->/g, '').replace(/>\s+</g, '><').trim(); }