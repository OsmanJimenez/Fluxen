import { describe, expect, it } from 'vitest';
import { collectBrowserInfo } from './browser-info.logic';
describe('browser-info logic', () => {
  it('returns an array of environment diagnostics without throwing', () => {
    expect(Array.isArray(collectBrowserInfo())).toBe(true);
  });
});