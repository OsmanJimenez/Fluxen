import { describe, expect, it } from 'vitest';
import { EDGE_DETECTION_MANIFEST } from './edge-detection.definition';
import { applyEdgeDetection } from './edge-detection.processor';

describe('Feature: edge-detection (Decoupled Vertical Slice)', () => {
  it('declares its own manifest and executes real pixel transformation', () => {
    expect(EDGE_DETECTION_MANIFEST.id).toBe('edge-detection');
    const flat = new Uint8ClampedArray(9 * 4).fill(100);
    const out = applyEdgeDetection(flat, 3, 3);
    expect(out[4 * 4]).toBe(0);
  });
});
