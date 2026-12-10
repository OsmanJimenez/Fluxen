import { describe, expect, it } from 'vitest';
import { analyzeMissingCells } from './csv-missing.logic';

describe('csv-missing logic', () => {
  it('counts empty cells and calculates missing percentage per column', () => {
    const res = analyzeMissingCells('a,b\n1,\n2,x\n,y\n4,');
    expect(res[0].missing).toBe(1);
    expect(res[0].missingPercent).toBe(25);
    expect(res[1].missing).toBe(2);
    expect(res[1].missingPercent).toBe(50);
  });
});
