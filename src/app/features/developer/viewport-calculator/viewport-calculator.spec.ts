import { describe, expect, it } from 'vitest';
import { computeViewportUnits } from './viewport-calculator.logic';
describe('viewport-calculator logic', () => {
  it('converts pixels to vw/vh/vmin/vmax', () => {
    const r = computeViewportUnits(144, 1440, 900);
    expect(r.vw).toBeCloseTo(10, 4);
    expect(r.vh).toBeCloseTo(16, 4);
  });
});