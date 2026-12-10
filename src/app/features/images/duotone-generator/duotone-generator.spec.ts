import { describe, expect, it } from 'vitest';
import { DUOTONE_GENERATOR_MANIFEST } from './duotone-generator.definition';
import { applyDuotone } from './duotone-generator.processor';

describe('Feature: duotone-generator (Decoupled Vertical Slice)', () => {
  it('declares its own manifest and executes real pixel transformation', () => {
    expect(DUOTONE_GENERATOR_MANIFEST.id).toBe('duotone-generator');
    const px = new Uint8ClampedArray([0, 0, 0, 255, 255, 255, 255, 255]);
    const res = applyDuotone(px, 2, 1, { darkColor: '#102030', lightColor: '#abcdef' });
    expect([res[0], res[1], res[2]]).toEqual([0x10, 0x20, 0x30]);
    expect([res[4], res[5], res[6]]).toEqual([0xab, 0xcd, 0xef]);
  });
});
