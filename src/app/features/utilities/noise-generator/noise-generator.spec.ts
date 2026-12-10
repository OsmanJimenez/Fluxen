import { describe, expect, it } from 'vitest';
import { generateNoiseSamples } from './noise-generator.logic';
describe('noise-generator logic', () => {
  it('synthesizes non-zero white, pink and brown noise buffers', () => {
    for (const c of ['white', 'pink', 'brown'] as const) {
      const buf = generateNoiseSamples(c, 512);
      expect(buf.length).toBe(512);
      expect(buf.some((v) => v !== 0)).toBe(true);
    }
  });
});