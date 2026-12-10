export function formatMarkdownConsistent(md: string): string {
  return md
    .replace(/\r\n?/g, '\n')
    .split('\n')
    .map((line) => {
      const trimmedRight = line.replace(/[ \t]+$/g, '');
      const heading = trimmedRight.replace(/^(#{1,6})([^#\s])/, '$1 $2');
      return heading.replace(/^(\s*)[*+]\s+/, '$1- ');
    })
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}
