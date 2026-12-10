export type TextCaseMode = 'upper' | 'lower' | 'title' | 'sentence' | 'camel' | 'pascal' | 'snake' | 'kebab' | 'constant';

function splitWords(text: string): string[] {
  return text
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/[_-]+/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
}

export function convertTextCase(text: string, mode: TextCaseMode): string {
  if (!text) return '';
  switch (mode) {
    case 'upper': return text.toUpperCase();
    case 'lower': return text.toLowerCase();
    case 'title': return text.toLowerCase().replace(/(^|\s)\S/g, (c) => c.toUpperCase());
    case 'sentence': return text.toLowerCase().replace(/(^\s*|[.!?]\s+)(\S)/g, (_, p, c) => p + c.toUpperCase());
    case 'camel': {
      const w = splitWords(text).map((s) => s.toLowerCase());
      return w.map((s, i) => (i === 0 ? s : s[0].toUpperCase() + s.slice(1))).join('');
    }
    case 'pascal': return splitWords(text).map((s) => s[0].toUpperCase() + s.slice(1).toLowerCase()).join('');
    case 'snake': return splitWords(text).map((s) => s.toLowerCase()).join('_');
    case 'kebab': return splitWords(text).map((s) => s.toLowerCase()).join('-');
    case 'constant': return splitWords(text).map((s) => s.toUpperCase()).join('_');
  }
}
