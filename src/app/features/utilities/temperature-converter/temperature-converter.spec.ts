import { describe, expect, it } from 'vitest';
import { convertAllTemp } from './temperature-converter.logic';
describe('temperature-converter logic', () => {
  it('converts 100 C to 212 F and 373.15 K', () => {
    const r = convertAllTemp(100, 'C');
    expect(r.F).toBeCloseTo(212, 4);
    expect(r.K).toBeCloseTo(373.15, 2);
  });
});