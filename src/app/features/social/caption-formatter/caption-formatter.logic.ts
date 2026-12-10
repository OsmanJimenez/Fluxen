export interface CaptionFormatOptions {
  readonly preserveBlankLines: boolean;
  readonly normalizeBullets: boolean;
  readonly bulletSymbol: string;
  readonly hashtagBlockSpacing: number;
  readonly ctaLine: string;
}

export interface CaptionFormatResult {
  readonly formatted: string;
  readonly charCount: number;
  readonly lineCount: number;
  readonly instagramRemaining: number;
}

const INVISIBLE_LINE_CHAR = '\u2800';

export function formatSocialCaption(raw: string, options: CaptionFormatOptions): CaptionFormatResult {
  const normalizedNewlines = raw.replace(/\r\n?/g, '\n');
  const rawLines = normalizedNewlines.split('\n').map((line) => line.replace(/[ \t]+$/g, ''));

  const processedLines: string[] = [];
  for (const line of rawLines) {
    if (line.trim() === '') {
      processedLines.push(options.preserveBlankLines ? INVISIBLE_LINE_CHAR : '');
      continue;
    }
    if (options.normalizeBullets && /^\s*[-*•]\s+/.test(line)) {
      processedLines.push(line.replace(/^\s*[-*•]\s+/, `${options.bulletSymbol} `));
    } else {
      processedLines.push(line);
    }
  }

  // Trim leading/trailing empty filler lines
  while (processedLines.length > 0 && (processedLines[0] === '' || processedLines[0] === INVISIBLE_LINE_CHAR)) {
    processedLines.shift();
  }
  while (
    processedLines.length > 0 &&
    (processedLines[processedLines.length - 1] === '' ||
      processedLines[processedLines.length - 1] === INVISIBLE_LINE_CHAR)
  ) {
    processedLines.pop();
  }

  const cta = options.ctaLine.trim();
  if (cta) {
    const gap = Math.max(1, Math.min(5, Math.floor(options.hashtagBlockSpacing)));
    for (let i = 0; i < gap; i++) {
      processedLines.push(options.preserveBlankLines ? INVISIBLE_LINE_CHAR : '');
    }
    processedLines.push(cta);
  }

  const formatted = processedLines.join('\n');
  return {
    formatted,
    charCount: formatted.length,
    lineCount: formatted ? processedLines.length : 0,
    instagramRemaining: 2200 - formatted.length,
  };
}
