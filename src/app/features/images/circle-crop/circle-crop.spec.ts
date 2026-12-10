import { describe, expect, it } from 'vitest';
import { computeCircleDrawRect } from './circle-crop.logic';

describe('circle-crop.logic', () => {
  it('centers landscape images using cover scale and respects zoom and offset', () => {
    const centered = computeCircleDrawRect(1000, 500, 500, 1, 0, 0);
    expect(centered.dw).toBe(1000);
    expect(centered.dh).toBe(500);
    expect(centered.dx).toBe(-250);
    expect(centered.dy).toBe(0);

    const shifted = computeCircleDrawRect(1000, 500, 500, 1, 100, 0);
    expect(shifted.dx).toBe(0);

    const zoomed = computeCircleDrawRect(500, 500, 500, 2, 0, 0);
    expect(zoomed.dw).toBe(1000);
    expect(zoomed.dx).toBe(-250);
  });
});
