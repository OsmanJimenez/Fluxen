export function renderCodeCardSvg(code: string, title = 'snippet.ts', bg = '#1e293b'): string {
  const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const lines = code.split(/\r?\n/);
  const h = Math.max(200, 110 + lines.length * 24);
  const tspans = lines.map((l, i) => `<tspan x="44" y="${96 + i * 24}">${esc(l) || ' '}</tspan>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 ${h}" width="800" height="${h}"><rect width="800" height="${h}" rx="16" fill="${bg}"/><circle cx="36" cy="34" r="7" fill="#ef4444"/><circle cx="58" cy="34" r="7" fill="#f59e0b"/><circle cx="80" cy="34" r="7" fill="#22c55e"/><text x="110" y="39" fill="#94a3b8" font-family="monospace" font-size="14">${esc(title)}</text><text fill="#e2e8f0" font-family="monospace" font-size="16" xml:space="preserve">${tspans}</text></svg>`;
}