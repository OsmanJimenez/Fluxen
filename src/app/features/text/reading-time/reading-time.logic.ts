export function estimateReadingAndSpeakingTime(text: string, wpmRead = 220, wpmSpeak = 135): {
  words: number;
  readSeconds: number;
  speakSeconds: number;
  readLabel: string;
  speakLabel: string;
} {
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const readSeconds = Math.ceil((words / Math.max(60, wpmRead)) * 60);
  const speakSeconds = Math.ceil((words / Math.max(60, wpmSpeak)) * 60);
  const fmt = (sec: number) => (sec < 60 ? `${sec} s` : `${Math.floor(sec / 60)} min ${sec % 60} s`);
  return { words, readSeconds, speakSeconds, readLabel: fmt(readSeconds), speakLabel: fmt(speakSeconds) };
}
