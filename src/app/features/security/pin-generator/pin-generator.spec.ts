import { describe, expect, it } from 'vitest';
import { generatePins, hasSequentialRun } from './pin-generator.logic';

describe('pin-generator logic', () => {
  it('generates numeric PINs respecting length, no consecutive repeats, and no sequential runs', () => {
    const res = generatePins({
      digits: 6,
      count: 15,
      avoidConsecutiveRepeats: true,
      avoidSequentialRuns: true,
    });

    expect(res.pins).toHaveLength(15);
    expect(res.entropyBits).toBeCloseTo(19.9, 1);
    for (const pin of res.pins) {
      expect(pin).toMatch(/^\d{6}$/);
      expect(/(\d)\1/.test(pin)).toBe(false);
      expect(hasSequentialRun(pin)).toBe(false);
    }
  });

  it('detects ascending and descending sequential runs', () => {
    expect(hasSequentialRun('412399')).toBe(true);
    expect(hasSequentialRun('876201')).toBe(true);
    expect(hasSequentialRun('482951')).toBe(false);
  });
});
