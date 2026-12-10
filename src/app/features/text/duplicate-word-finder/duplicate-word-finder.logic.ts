export interface DuplicateWordReport {
  readonly consecutiveDoubles: readonly string[];
  readonly overused: readonly { word: string; count: number }[];
}

export function findDuplicateWords(text: string): DuplicateWordReport {
  const doubles = Array.from(text.matchAll(/\b([\p{L}]+)\s+\1\b/giu)).map((m) => m[0]);
  const tokens = text.toLowerCase().match(/[\p{L}]{3,}/gu) ?? [];
  const freq = new Map<string, number>();
  for (const t of tokens) freq.set(t, (freq.get(t) ?? 0) + 1);
  const overused = Array.from(freq.entries())
    .filter(([, c]) => c >= 2)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 20)
    .map(([word, count]) => ({ word, count }));
  return { consecutiveDoubles: doubles, overused };
}
