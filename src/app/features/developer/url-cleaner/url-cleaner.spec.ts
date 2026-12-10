import { describe, expect, it } from 'vitest';
import { cleanTrackingUrl } from './url-cleaner.logic';
describe('url-cleaner logic', () => {
  it('transforms input accurately', () => {
    expect(cleanTrackingUrl("https://example.com/a?id=1&utm_source=mail&fbclid=9")).toBe("https://example.com/a?id=1");
  });
});