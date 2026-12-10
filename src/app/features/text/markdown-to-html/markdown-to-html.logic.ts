function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export function convertMarkdownToCleanHtml(md: string): string {
  const inline = (s: string) =>
    esc(s)
      .replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, '<a href="$2" rel="noopener noreferrer">$1</a>')
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.+?)\*/g, '<em>$1</em>')
      .replace(/`([^`]+)`/g, '<code>$1</code>');

  return md
    .replace(/\r\n?/g, '\n')
    .split('\n')
    .map((raw) => {
      const l = raw.trim();
      if (!l) return '';
      if (l.startsWith('### ')) return `<h3>${inline(l.slice(4))}</h3>`;
      if (l.startsWith('## ')) return `<h2>${inline(l.slice(3))}</h2>`;
      if (l.startsWith('# ')) return `<h1>${inline(l.slice(2))}</h1>`;
      if (/^[-*]\s+/.test(l)) return `<li>${inline(l.replace(/^[-*]\s+/, ''))}</li>`;
      return `<p>${inline(l)}</p>`;
    })
    .filter(Boolean)
    .join('\n');
}
