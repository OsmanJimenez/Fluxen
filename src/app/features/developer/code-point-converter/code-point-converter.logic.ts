export function textToCodePoints(t: string): string { return [...t].map((ch) => 'U+' + (ch.codePointAt(0) ?? 0).toString(16).toUpperCase().padStart(4, '0')).join(' '); }
export function codePointsToText(raw: string): string {
  return (raw.match(/(?:U\+|0x)?([0-9a-fA-F]{2,6})/gi) ?? []).map((m) => String.fromCodePoint(parseInt(m.replace(/^U\+|^0x/i, ''), 16))).join('');
}