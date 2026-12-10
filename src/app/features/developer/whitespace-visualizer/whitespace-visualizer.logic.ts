export function visualizeWhitespace(text: string) {
  let spaces = 0, tabs = 0, nbsp = 0, zwsp = 0;
  const visible = [...text].map((ch) => {
    if (ch === ' ') { spaces++; return '·'; }
    if (ch === '\t') { tabs++; return '→   '; }
    if (ch === '\u00a0') { nbsp++; return '⍽'; }
    if (ch === '\u200b' || ch === '\ufeff') { zwsp++; return '⟦ZW⟧'; }
    if (ch === '\r') return '␍';
    if (ch === '\n') return '↵\n';
    return ch;
  }).join('');
  return { visible, spaces, tabs, nbsp, zwsp };
}