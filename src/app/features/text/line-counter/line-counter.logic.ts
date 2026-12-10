export function countLinesDetailed(text: string): {
  totalLines: number;
  nonEmptyLines: number;
  blankLines: number;
  longestLineLength: number;
} {
  if (!text) return { totalLines: 0, nonEmptyLines: 0, blankLines: 0, longestLineLength: 0 };
  const lines = text.replace(/\r\n?/g, '\n').split('\n');
  const blankLines = lines.filter((l) => l.trim() === '').length;
  const longestLineLength = Math.max(0, ...lines.map((l) => l.length));
  return { totalLines: lines.length, nonEmptyLines: lines.length - blankLines, blankLines, longestLineLength };
}
