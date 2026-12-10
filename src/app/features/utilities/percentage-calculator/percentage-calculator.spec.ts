import { describe, expect, it } from 'vitest';
import { PERCENTAGE_CALCULATOR_MANIFEST } from './percentage-calculator.definition';
import {
  calculatePercentChange,
  calculatePercentOf,
  calculateWhatPercent,
} from './percentage-calculator.logic';

describe('Feature: percentage-calculator (Vertical Slice)', () => {
  it('declares an independent calculator manifest', () => {
    expect(PERCENTAGE_CALCULATOR_MANIFEST.id).toBe('percentage-calculator');
    expect(PERCENTAGE_CALCULATOR_MANIFEST.experienceKind).toBe('calculator');
  });

  it('computes X% of Y, added, and subtracted accurately', () => {
    const r = calculatePercentOf(19, 250);
    expect(r.value).toBe(47.5);
    expect(r.added).toBe(297.5);
    expect(r.subtracted).toBe(202.5);
  });

  it('computes what percent and percent change, rejecting zero denominators', () => {
    expect(calculateWhatPercent(45, 180)).toBe(25);
    expect(() => calculateWhatPercent(10, 0)).toThrow();

    expect(calculatePercentChange(200, 260)).toEqual({ delta: 60, percentChange: 30 });
    expect(calculatePercentChange(200, 150)).toEqual({ delta: -50, percentChange: -25 });
    expect(() => calculatePercentChange(0, 100)).toThrow();
  });
});
