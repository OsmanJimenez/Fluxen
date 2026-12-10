import { describe, expect, it } from 'vitest';
import { formatSocialCaption } from './caption-formatter.logic';

describe('caption-formatter logic', () => {
  it('replaces blank lines with invisible separator, normalizes bullets, and appends CTA', () => {
    const raw = 'Titular   \n\n- Uno\n* Dos\n\nCierre';
    const res = formatSocialCaption(raw, {
      preserveBlankLines: true,
      normalizeBullets: true,
      bulletSymbol: '✦',
      hashtagBlockSpacing: 2,
      ctaLine: 'Comparte esto',
    });

    const lines = res.formatted.split('\n');
    expect(lines[0]).toBe('Titular');
    expect(lines[1]).toBe('\u2800');
    expect(lines[2]).toBe('✦ Uno');
    expect(lines[3]).toBe('✦ Dos');
    expect(lines[lines.length - 1]).toBe('Comparte esto');
    expect(res.instagramRemaining).toBe(2200 - res.formatted.length);
  });
});
