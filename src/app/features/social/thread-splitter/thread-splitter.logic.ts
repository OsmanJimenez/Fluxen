export type ThreadNumberingStyle = 'fraction' | 'slash-end' | 'none';

export interface ThreadSplitOptions {
  readonly maxLength: number;
  readonly numbering: ThreadNumberingStyle;
}

export interface ThreadPostItem {
  readonly index: number;
  readonly total: number;
  readonly text: string;
  readonly length: number;
}

function buildSuffix(index: number, total: number, style: ThreadNumberingStyle): string {
  if (style === 'none') return '';
  if (style === 'fraction') return ` (${index}/${total})`;
  return ` ${index}/${total}`;
}

export function splitIntoThreadPosts(raw: string, options: ThreadSplitOptions): ThreadPostItem[] {
  const maxLength = Math.max(40, Math.min(2000, Math.floor(options.maxLength)));
  const cleaned = raw.replace(/\r\n?/g, '\n').trim();
  if (!cleaned) return [];

  // Reserve room for numbering suffix (e.g. " (99/99)" -> 8 chars)
  const reserve = options.numbering === 'none' ? 0 : 9;
  const chunkLimit = Math.max(20, maxLength - reserve);

  const paragraphs = cleaned.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
  const chunks: string[] = [];

  for (const para of paragraphs) {
    const words = para.split(/\s+/);
    let current = '';
    for (const word of words) {
      if (!current) {
        if (word.length <= chunkLimit) {
          current = word;
        } else {
          for (let i = 0; i < word.length; i += chunkLimit) {
            chunks.push(word.slice(i, i + chunkLimit));
          }
        }
        continue;
      }

      if (current.length + 1 + word.length <= chunkLimit) {
        current = `${current} ${word}`;
      } else {
        chunks.push(current);
        if (word.length <= chunkLimit) {
          current = word;
        } else {
          current = '';
          for (let i = 0; i < word.length; i += chunkLimit) {
            chunks.push(word.slice(i, i + chunkLimit));
          }
        }
      }
    }
    if (current) chunks.push(current);
  }

  const total = chunks.length;
  return chunks.map((body, idx) => {
    const text = `${body}${buildSuffix(idx + 1, total, options.numbering)}`;
    return {
      index: idx + 1,
      total,
      text,
      length: text.length,
    };
  });
}
