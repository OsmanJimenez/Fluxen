export interface TextAnalysisSummary {
  readonly characters: number;
  readonly words: number;
  readonly sentences: number;
  readonly paragraphs: number;
  readonly readingMinutes: number;
  readonly topWords: readonly { word: string; count: number }[];
}

export function analyzeFullText(text: string): TextAnalysisSummary {
  const tokens = text.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
  const freq = new Map<string, number>();
  for (const t of tokens) {
    if (t.length >= 3) freq.set(t, (freq.get(t) ?? 0) + 1);
  }
  const topWords = Array.from(freq.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([word, count]) => ({ word, count }));
  const sentences = text.trim() ? text.trim().split(/[.!?]+/).filter((s) => s.trim()).length : 0;
  const paragraphs = text.trim() ? text.replace(/\r\n?/g, '\n').split(/\n\s*\n+/).filter((p) => p.trim()).length : 0;
  return {
    characters: Array.from(text).length,
    words: tokens.length,
    sentences,
    paragraphs,
    readingMinutes: Math.max(1, Math.ceil(tokens.length / 220)),
    topWords,
  };
}
