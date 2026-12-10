export function trimEachLine(text: string): string {
  return text.replace(/\r\n?/g, '\n').split('\n').map((l) => l.trim()).join('\n');
}
