import { describe, expect, it } from 'vitest';
import { computeCornerRadiusPx } from './rounded-corners.logic';

describe('rounded-corners.logic', () => {
  it('maps 0..50% corner radius to 0..min(w,h)/2 pixels', () => {
    expect(computeCornerRadiusPx(400, 200, 0)).toBe(0);
    expect(computeCornerRadiusPx(400, 200, 25)).toBe(50);
    expect(computeCornerRadiusPx(400, 200, 50)).toBe(100);
    expect(computeCornerRadiusPx(400, 200, 90)).toBe(100);
  });
});
