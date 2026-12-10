import { describe, expect, it } from 'vitest';
import { HALFTONE_GENERATOR_MANIFEST } from './halftone-generator.definition';
import { applyHalftone } from './halftone-generator.processor';

describe('Feature: halftone-generator (Decoupled Vertical Slice)', () => {
  it('declares its own manifest and executes real pixel transformation', () => {
    expect(HALFTONE_GENERATOR_MANIFEST.id).toBe('halftone-generator');
    const mid = new Uint8ClampedArray(16 * 4).fill(128);
    const out = applyHalftone(mid, 4, 4);
    expect(out.some((v, i) => i % 4 === 0 && v === 0)).toBe(true);
    expect(out.some((v, i) => i % 4 === 0 && v === 255)).toBe(true);
  });
});
