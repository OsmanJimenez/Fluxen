import { describe, expect, it } from 'vitest';
import { generatePasswords } from './password-generator.logic';

describe('password-generator logic', () => {
  it('generates passwords with exact length, count, guaranteed sets, and no ambiguous chars', () => {
    const res = generatePasswords({
      length: 24,
      count: 6,
      uppercase: true,
      lowercase: true,
      digits: true,
      symbols: true,
      excludeAmbiguous: true,
    });

    expect(res.passwords).toHaveLength(6);
    expect(res.entropyBits).toBeGreaterThan(120);
    for (const pwd of res.passwords) {
      expect(pwd).toHaveLength(24);
      expect(/[A-Z]/.test(pwd)).toBe(true);
      expect(/[a-z]/.test(pwd)).toBe(true);
      expect(/[0-9]/.test(pwd)).toBe(true);
      expect(/[^A-Za-z0-9]/.test(pwd)).toBe(true);
      expect(/[0Oo1lI]/.test(pwd)).toBe(false);
    }
  });

  it('throws when no character pool is enabled', () => {
    expect(() =>
      generatePasswords({
        length: 16,
        count: 1,
        uppercase: false,
        lowercase: false,
        digits: false,
        symbols: false,
        excludeAmbiguous: false,
      }),
    ).toThrow(/al menos un conjunto/);
  });
});
