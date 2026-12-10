export function countCharactersDetailed(text: string): {
  withSpaces: number;
  withoutSpaces: number;
  utf8Bytes: number;
  words: number;
} {
  return {
    withSpaces: Array.from(text).length,
    withoutSpaces: Array.from(text.replace(/\s/g, '')).length,
    utf8Bytes: new TextEncoder().encode(text).byteLength,
    words: text.trim() ? text.trim().split(/\s+/).length : 0,
  };
}
