import { describe, expect, it } from 'vitest';
import { SEPIA_FILTER_MANIFEST } from './sepia-filter.definition';
import { applySepia } from './sepia-filter.processor';

describe('Feature: sepia-filter (Decoupled Vertical Slice)', () => {
  it('declares its own manifest and executes real pixel transformation', () => {
    expect(SEPIA_FILTER_MANIFEST.id).toBe('sepia-filter');
    const px = new Uint8ClampedArray([100, 150, 200, 255]);
    const res = applySepia(px, 1, 1, { intensity: 100 });
    expect(res[0]).toBeGreaterThan(res[2]);
  });
});
