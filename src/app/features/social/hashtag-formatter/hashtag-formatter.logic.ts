export type HashtagCaseStyle = 'camel' | 'lower' | 'upper';

export interface HashtagFormatOptions {
  readonly caseStyle: HashtagCaseStyle;
  readonly stripAccents: boolean;
  readonly deduplicate: boolean;
  readonly maxTags: number;
}

export interface HashtagFormatResult {
  readonly tags: readonly string[];
  readonly output: string;
  readonly duplicateCount: number;
  readonly charCount: number;
}

function cleanWord(word: string, stripAccents: boolean): string {
  const base = stripAccents ? word.normalize('NFD').replace(/[\u0300-\u036f]/g, '') : word;
  return base.replace(/[^a-zA-Z0-9\u00C0-\u024F_]/g, '');
}

export function formatHashtags(raw: string, options: HashtagFormatOptions): HashtagFormatResult {
  const tokens = raw
    .split(/[\n,;]+/)
    .map((chunk) => chunk.trim().replace(/^#+/, ''))
    .filter((chunk) => chunk.length > 0);

  const seen = new Set<string>();
  const tags: string[] = [];
  let duplicateCount = 0;

  for (const phrase of tokens) {
    const words = phrase
      .split(/\s+/)
      .map((w) => cleanWord(w, options.stripAccents))
      .filter((w) => w.length > 0);
    if (words.length === 0) continue;

    let body = '';
    if (options.caseStyle === 'camel') {
      body = words.map((w) => w[0].toUpperCase() + w.slice(1).toLowerCase()).join('');
    } else if (options.caseStyle === 'upper') {
      body = words.join('').toUpperCase();
    } else {
      body = words.join('').toLowerCase();
    }

    const dedupeKey = body.toLowerCase();
    if (options.deduplicate && seen.has(dedupeKey)) {
      duplicateCount++;
      continue;
    }
    seen.add(dedupeKey);
    tags.push(`#${body}`);
    if (options.maxTags > 0 && tags.length >= options.maxTags) {
      break;
    }
  }

  const output = tags.join(' ');
  return {
    tags,
    output,
    duplicateCount,
    charCount: output.length,
  };
}
