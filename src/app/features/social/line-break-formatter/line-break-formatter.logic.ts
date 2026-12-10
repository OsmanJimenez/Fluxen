export type InvisibleCharMode = 'braille' | 'invisible-separator' | 'dot';

export interface LineBreakFormatResult {
  readonly output: string;
  readonly blankLinesPreserved: number;
  readonly trailingSpacesRemoved: number;
}

const MODE_CHAR: Record<InvisibleCharMode, string> = {
  braille: '\u2800',
  'invisible-separator': '\u2063',
  dot: '·',
};

export function formatSocialLineBreaks(
  raw: string,
  mode: InvisibleCharMode = 'braille',
): LineBreakFormatResult {
  const filler = MODE_CHAR[mode];
  const lines = raw.replace(/\r\n?/g, '\n').split('\n');
  let blankLinesPreserved = 0;
  let trailingSpacesRemoved = 0;

  const out = lines.map((line) => {
    const trimmedRight = line.replace(/[ \t]+$/g, '');
    if (trimmedRight.length < line.length) {
      trailingSpacesRemoved += line.length - trimmedRight.length;
    }
    if (trimmedRight.trim() === '') {
      blankLinesPreserved++;
      return filler;
    }
    return trimmedRight;
  });

  return {
    output: out.join('\n'),
    blankLinesPreserved,
    trailingSpacesRemoved,
  };
}
