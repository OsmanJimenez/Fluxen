export function countParagraphsDetailed(text: string): {
  paragraphs: number;
  avgWordsPerParagraph: number;
  maxParagraphWords: number;
} {
  const paras = text.replace(/\r\n?/g, '\n').split(/\n\s*\n+/).map((p) => p.trim()).filter(Boolean);
  if (paras.length === 0) return { paragraphs: 0, avgWordsPerParagraph: 0, maxParagraphWords: 0 };
  const wordCounts = paras.map((p) => p.split(/\s+/).filter(Boolean).length);
  const sum = wordCounts.reduce((a, b) => a + b, 0);
  return {
    paragraphs: paras.length,
    avgWordsPerParagraph: Math.round((sum / paras.length) * 10) / 10,
    maxParagraphWords: Math.max(...wordCounts),
  };
}
