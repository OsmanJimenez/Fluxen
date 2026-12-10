export function countSentencesDetailed(text: string): {
  sentences: number;
  avgWordsPerSentence: number;
  readabilityNote: string;
} {
  const cleaned = text.trim();
  if (!cleaned) return { sentences: 0, avgWordsPerSentence: 0, readabilityNote: 'Sin texto' };
  const sentences = cleaned.split(/[.!?]+/).map((s) => s.trim()).filter(Boolean);
  const words = cleaned.split(/\s+/).filter(Boolean).length;
  const avg = sentences.length ? Math.round((words / sentences.length) * 10) / 10 : 0;
  const readabilityNote = avg <= 14 ? 'Muy claro y directo' : avg <= 22 ? 'Legibilidad estándar' : 'Oraciones densas';
  return { sentences: sentences.length, avgWordsPerSentence: avg, readabilityNote };
}
