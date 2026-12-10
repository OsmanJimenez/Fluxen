export function removeDuplicateLines(text: string): string {
  const seen = new Set<string>();
  return text.replace(/\r\n?/g, '\n').split('\n').filter((line) => {
    if (seen.has(line)) return false;
    seen.add(line);
    return true;
  }).join('\n');
}
