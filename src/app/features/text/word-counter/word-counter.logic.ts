export function countWordsDetailed(text: string): {
  words: number;
  uniqueWords: number;
  characters: number;
  avgWordLength: number;
} {
  const tokens = text.toLowerCase().match(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu) ?? [];
  const totalLen = tokens.reduce((acc, w) => acc + w.length, 0);
  return {
    words: tokens.length,
    uniqueWords: new Set(tokens).size,
    characters: Array.from(text).length,
    avgWordLength: tokens.length ? Math.round((totalLen / tokens.length) * 10) / 10 : 0,
  };
}
