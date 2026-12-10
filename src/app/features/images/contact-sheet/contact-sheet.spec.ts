import { describe, expect, it } from 'vitest';
import { computeContactSheetDimensions } from './contact-sheet.logic';

describe('contact-sheet.logic', () => {
  it('calculates contact sheet grid rows and exact canvas dimensions with captions', () => {
    const dims = computeContactSheetDimensions(7, 3, 200, 10, true);
    expect(dims.rows).toBe(3);
    // width = 20 + 3*200 + 2*10 = 640
    expect(dims.width).toBe(640);
    // height = 20 + 3*(200+28) + 2*10 = 724
    expect(dims.height).toBe(724);
  });
});
