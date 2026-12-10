import { describe, expect, it } from 'vitest';
import { analyzeSocialText } from './social-character-counter.logic';

describe('social-character-counter logic', () => {
  it('counts Unicode characters, words, hashtags, mentions, URLs, and platform over-limits', () => {
    const text = 'Hola @dev visita https://fluxen.app #Angular #Web ' + 'a'.repeat(260);
    const report = analyzeSocialText(text);

    expect(report.hashtags).toBe(2);
    expect(report.mentions).toBe(1);
    expect(report.urls).toBe(1);

    const x = report.platforms.find((p) => p.id === 'x');
    const linkedin = report.platforms.find((p) => p.id === 'linkedin');
    expect(x?.overLimit).toBe(true);
    expect(linkedin?.overLimit).toBe(false);
  });
});
