import { describe, expect, it } from 'vitest';
import { computePhoneMockupSize } from './phone-mockup.logic';

describe('phone-mockup.logic', () => {
  it('adds 18px phone bezel, top notch area, and bottom home indicator', () => {
    const d = computePhoneMockupSize(390, 844, 40);
    expect(d.bezel).toBe(18);
    expect(d.chromeTop).toBe(36);
    expect(d.extraBottom).toBe(36);
  });
});
