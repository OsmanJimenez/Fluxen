export function formatCss(css: string): string {
  let indent = 0; let out = ''; let inStr: string | null = null;
  const s = css.replace(/\s+/g, ' ').trim();
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (inStr) { out += c; if (c === inStr && s[i - 1] !== '\\') inStr = null; continue; }
    if (c === '"' || c === "'") { inStr = c; out += c; continue; }
    if (c === '{') { indent++; out += ' {\n' + '  '.repeat(indent); }
    else if (c === '}') { indent = Math.max(0, indent - 1); out = out.trimEnd() + '\n' + '  '.repeat(indent) + '}\n' + '  '.repeat(indent); }
    else if (c === ';') { out += ';\n' + '  '.repeat(indent); }
    else out += c;
  }
  return out.replace(/\n\s*\n+/g, '\n').trim();
}