import { describe, expect, it } from 'vitest';
import { previewCombinedSize } from './image-combine.logic';

describe('image-combine.logic', () => {
  it('computes combined horizontal and vertical canvas dimensions including gap', () => {
    const items = [
      { width: 400, height: 300 },
      { width: 500, height: 200 },
    ];
    expect(previewCombinedSize(items, 'horizontal', 20)).toEqual({ width: 920, height: 300 });
    expect(previewCombinedSize(items, 'vertical', 10)).toEqual({ width: 500, height: 510 });
  });
});
