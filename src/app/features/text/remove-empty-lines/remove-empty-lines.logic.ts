export function removeEmptyLines(text: string): string {
  return text.replace(/\r\n?/g, '\n').split('\n').filter((l) => l.trim() !== '').join('\n');
}
