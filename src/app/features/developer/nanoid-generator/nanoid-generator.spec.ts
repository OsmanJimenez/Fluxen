import { describe, expect, it } from 'vitest';
import { generateNanoIds } from './nanoid-generator.logic';
describe('nanoid-generator logic', () => {
  it('generates URL-safe Nano IDs of requested length', () => {
    const ids = generateNanoIds(16, 4);
    expect(ids.length).toBe(4);
    expect(ids.every((s) => s.length === 16)).toBe(true);
  });
});