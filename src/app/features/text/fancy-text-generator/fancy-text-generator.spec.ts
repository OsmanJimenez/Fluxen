import { describe, expect, it } from 'vitest';
import { generateFancyTextVariants } from './fancy-text-generator.logic';
describe('fancy-text-generator logic', () => {
  it('generates 10 distinct Unicode text style variants', () => {
    const vars = generateFancyTextVariants('Hello');
    expect(vars).toHaveLength(10);
    expect(new Set(vars.map((v) => v.value)).size).toBe(10);
  });
});
