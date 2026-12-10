import { describe, expect, it } from 'vitest';
import { computeCaptionedHeight } from './add-caption.logic';

describe('add-caption.logic', () => {
  it('expands canvas height by the caption bar height without clipping the image', () => {
    expect(computeCaptionedHeight(600, 80)).toBe(680);
    expect(computeCaptionedHeight(600, 10)).toBe(624);
  });
});
