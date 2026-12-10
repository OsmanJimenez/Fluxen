import { describe, expect, it } from 'vitest';
import { resolveWatermarkAnchor } from './image-watermark.logic';

describe('image-watermark.logic', () => {
  it('computes corner and center anchor coordinates with proper text alignment', () => {
    const br = resolveWatermarkAnchor(1000, 500, 'bottom-right');
    expect(br.align).toBe('right');
    expect(br.baseline).toBe('bottom');
    expect(br.x).toBe(980);
    expect(br.y).toBe(480);

    const center = resolveWatermarkAnchor(1000, 500, 'center');
    expect(center).toEqual({ x: 500, y: 250, align: 'center', baseline: 'middle' });
  });
});
