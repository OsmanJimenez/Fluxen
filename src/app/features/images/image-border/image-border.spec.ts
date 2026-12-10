import { describe, expect, it } from 'vitest';
import { computeFramedDimensions } from './image-border.logic';

describe('image-border.logic', () => {
  it('adds symmetric outer padding around image dimensions', () => {
    expect(computeFramedDimensions(800, 600, 40)).toEqual({ width: 880, height: 680 });
    expect(computeFramedDimensions(800, 600, 0)).toEqual({ width: 800, height: 600 });
  });
});
