import { describe, expect, it } from 'vitest';
import { IMAGE_REDACT_MANIFEST } from './image-redact.definition';
import { applyImageRedaction } from './image-redact.processor';

describe('Feature: image-redact (Decoupled Vertical Slice)', () => {
  it('declares its own manifest and executes real pixel transformation', () => {
    expect(IMAGE_REDACT_MANIFEST.id).toBe('image-redact');
    const px = new Uint8ClampedArray(64 * 4);
    for (let i = 0; i < 64; i++) { px[i * 4] = i % 2 === 0 ? 0 : 200; px[i * 4 + 3] = 255; }
    const out = applyImageRedaction(px, 8, 8, 8);
    expect(out[0]).toBe(100); expect(out[4]).toBe(100);
  });
});
