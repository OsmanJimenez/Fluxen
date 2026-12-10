import { describe, expect, it } from 'vitest';
import { stripUtmParams } from './utm-cleaner.logic';
describe('utm-cleaner logic', () => {
  it('removes utm_* parameters while preserving other params', () => {
    expect(stripUtmParams('https://a.co/?id=5&utm_source=tw&utm_campaign=x')).toBe('https://a.co/?id=5');
  });
});