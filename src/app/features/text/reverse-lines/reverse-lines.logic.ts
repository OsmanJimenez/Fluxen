export function reverseTextLines(text: string): string {
  return text.replace(/\r\n?/g, '\n').split('\n').reverse().join('\n');
}
