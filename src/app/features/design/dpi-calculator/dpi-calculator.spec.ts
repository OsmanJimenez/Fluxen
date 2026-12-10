import { describe, expect, it } from 'vitest';
import { DPI_CALCULATOR_MANIFEST } from './dpi-calculator.definition';
import { calculateDpiMetrics } from './dpi-calculator.logic';

describe('Feature: dpi-calculator (Design Vertical Slice)', () => {
  it('computes exact PPI, dot pitch, and print dimensions', () => {
    expect(DPI_CALCULATOR_MANIFEST.id).toBe('dpi-calculator');
    const qhd = calculateDpiMetrics(2560, 1440, 27);
    expect(qhd.ppi).toBeCloseTo(108.8, 0);
    expect(qhd.printAt300Cm).toBe('21.7 × 12.2 cm');
    expect(() => calculateDpiMetrics(0, 1080, 27)).toThrow();
  });
});
