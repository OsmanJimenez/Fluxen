import { describe, expect, it } from 'vitest';
import { buildCssClamp } from './clamp-generator.logic';
describe('clamp-generator logic', () => {
  it('generates valid CSS clamp(min, preferred, max)', () => {
    const c = buildCssClamp(16, 32, 400, 1200, 16);
    expect(c).toContain('clamp(1.0000rem,'); expect(c).toContain('2.0000rem)');
  });
});