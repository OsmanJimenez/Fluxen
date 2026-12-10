import { describe, expect, it } from 'vitest';
import { evaluateScientific } from './scientific-calculator-pro.logic';
describe('scientific-calculator-pro logic', () => {
  it('evaluates scientific functions and operator precedence safely', () => {
    expect(evaluateScientific('2 + 3 * 4^2').value).toBe(50);
    expect(evaluateScientific('sin(30)', 'deg').value).toBeCloseTo(0.5, 6);
    expect(evaluateScientific('5!').value).toBe(120);
  });
});