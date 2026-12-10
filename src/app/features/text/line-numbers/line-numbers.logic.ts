export function toggleLineNumbers(text: string, mode: 'add' | 'remove', startAt = 1): string {
  const lines = text.replace(/\r\n?/g, '\n').split('\n');
  if (mode === 'remove') {
    return lines.map((l) => l.replace(/^\s*\d+[.):\s]+/, '')).join('\n');
  }
  const pad = String(startAt + lines.length - 1).length;
  return lines.map((l, i) => `${String(startAt + i).padStart(pad, ' ')}. ${l}`).join('\n');
}
