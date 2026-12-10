import { describe, expect, it } from 'vitest';
import { resolveTextCoords } from './add-text-to-image.logic';

describe('add-text-to-image.logic', () => {
  it('maps percentage coordinates onto image pixel coordinates and clamps out-of-range values', () => {
    expect(resolveTextCoords(1000, 500, 50, 50)).toEqual({ x: 500, y: 250 });
    expect(resolveTextCoords(1000, 500, -20, 140)).toEqual({ x: 0, y: 500 });
  });
});
