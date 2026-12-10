export function inspectUnicodeChars(text: string) {
  return [...text].slice(0, 200).map((ch) => {
    const cp = ch.codePointAt(0) ?? 0;
    const utf8 = Array.from(new TextEncoder().encode(ch)).map((b) => b.toString(16).toUpperCase().padStart(2, '0')).join(' ');
    const utf16 = Array.from({ length: ch.length }, (_, i) => ch.charCodeAt(i).toString(16).toUpperCase().padStart(4, '0')).join(' ');
    return { char: ch, codePoint: 'U+' + cp.toString(16).toUpperCase().padStart(4, '0'), utf8, utf16 };
  });
}