import { describe, expect, it } from 'vitest';
import { buildImageTransformSpec } from './image-transform.logic';

describe('image-transform.logic', () => {
  it('combines rotation, flip, and optional crop ratio into a single transform spec', () => {
    const spec = buildImageTransformSpec({
      rotateDeg: 90,
      flipH: true,
      flipV: false,
      cropRatio: 1,
      format: 'png',
    });
    expect(spec.rotateDeg).toBe(90);
    expect(spec.flipH).toBe(true);
    expect(spec.cropAspectRatio).toBe(1);
    expect(spec.format).toBe('png');
  });
});
