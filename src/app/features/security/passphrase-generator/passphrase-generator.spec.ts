import { describe, expect, it } from 'vitest';
import { generatePassphrases, PASSPHRASE_WORDLIST } from './passphrase-generator.logic';

describe('passphrase-generator logic', () => {
  it('uses a unique 256-word dictionary and generates formatted passphrases with accurate entropy', () => {
    expect(new Set(PASSPHRASE_WORDLIST).size).toBe(256);

    const res = generatePassphrases({
      wordCount: 5,
      separator: '-',
      capitalize: true,
      includeNumber: true,
      count: 4,
    });

    expect(res.passphrases).toHaveLength(4);
    // 5 * 8 bits + log2(900) (~9.8) ≈ 49.8 bits
    expect(res.entropyBits).toBeGreaterThanOrEqual(49);
    for (const phrase of res.passphrases) {
      const parts = phrase.split('-');
      expect(parts).toHaveLength(6);
      expect(/^[A-Z][a-z]+$/.test(parts[0])).toBe(true);
      expect(/^\d{3}$/.test(parts[5])).toBe(true);
    }
  });
});
