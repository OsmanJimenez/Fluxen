import { describe, expect, it } from 'vitest';
import { snapToGrid } from './grid-calculator.logic';
describe('grid-calculator logic', () => {
  it('snaps pixel sizes to nearest 8px grid multiple', () => {
    expect(snapToGrid(37, 8).nearest).toBe(40);
    expect(snapToGrid(37, 8).floor).toBe(32);
  });
});