export type LineSortMode = 'alpha-asc' | 'alpha-desc' | 'length-asc' | 'length-desc';

export function sortTextLines(text: string, mode: LineSortMode = 'alpha-asc'): string {
  const lines = text.replace(/\r\n?/g, '\n').split('\n');
  const sorted = [...lines].sort((a, b) => {
    if (mode === 'alpha-asc') return a.localeCompare(b, undefined, { numeric: true });
    if (mode === 'alpha-desc') return b.localeCompare(a, undefined, { numeric: true });
    if (mode === 'length-asc') return a.length - b.length;
    return b.length - a.length;
  });
  return sorted.join('\n');
}
