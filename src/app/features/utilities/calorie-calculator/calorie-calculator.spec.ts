import { describe, expect, it } from 'vitest';
import { computeTdee } from './calorie-calculator.logic';
describe('calorie-calculator logic', () => {
  it('computes Mifflin-St Jeor BMR and TDEE', () => {
    const r = computeTdee('male', 30, 75, 175, 1.55);
    expect(r.bmr).toBeCloseTo(1698.75, 2);
    expect(r.maintain).toBeCloseTo(2633.06, 1);
  });
});