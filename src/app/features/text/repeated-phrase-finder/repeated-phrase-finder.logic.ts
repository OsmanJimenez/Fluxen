export function findRepeatedPhrases(text: string, nGramSize = 3): readonly { phrase: string; count: number }[] {
  const n = Math.max(2, Math.min(6, Math.floor(nGramSize)));
  const words = text.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
  const freq = new Map<string, number>();
  for (let i = 0; i <= words.length - n; i++) {
    const phrase = words.slice(i, i + n).join(' ');
    freq.set(phrase, (freq.get(phrase) ?? 0) + 1);
  }
  return Array.from(freq.entries())
    .filter(([, c]) => c >= 2)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 20)
    .map(([phrase, count]) => ({ phrase, count }));
}
