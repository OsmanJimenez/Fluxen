import { describe, expect, it } from 'vitest';
import {
  buildBatchImagesSpec,
  buildBatchOutputFileName,
} from './batch-images.logic';

describe('batch-images.logic', () => {
  it('sanitizes filename prefix and replaces extension cleanly', () => {
    expect(buildBatchOutputFileName('hero.png', 'webp', 'opt-')).toBe('opt-hero.webp');
    expect(buildBatchOutputFileName('hero.png', 'jpg', '  ')).toBe('hero.jpg');
  });

  it('builds a combined transform spec honoring format, quality, maxWidth, and rotation', () => {
    const spec = buildBatchImagesSpec({
      format: 'webp',
      qualityPct: 80,
      maxWidth: 1200,
      rotateDeg: 90,
      prefix: '',
    });
    expect(spec.format).toBe('webp');
    expect(spec.quality).toBe(0.8);
    expect(spec.maxWidth).toBe(1200);
    expect(spec.rotateDeg).toBe(90);
  });
});
