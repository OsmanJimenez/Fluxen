import { describe, expect, it } from 'vitest';
import { SIGNATURE_EXTRACTOR_MANIFEST } from './signature-extractor.definition';
import { extractSignatureInk } from './signature-extractor.processor';

describe('Feature: signature-extractor (Decoupled Vertical Slice)', () => {
  it('declares its own manifest and executes real pixel transformation', () => {
    expect(SIGNATURE_EXTRACTOR_MANIFEST.id).toBe('signature-extractor');
    const px = new Uint8ClampedArray([240, 240, 240, 255, 30, 30, 40, 255]);
    const out = extractSignatureInk(px, 2, 1, 170);
    expect(out[3]).toBe(0);
    expect(out[7]).toBe(255);
  });
});
