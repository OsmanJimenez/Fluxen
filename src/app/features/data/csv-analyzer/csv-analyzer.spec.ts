import { describe, expect, it } from 'vitest';
import { analyzeCsvColumns } from './csv-analyzer.logic';

describe('csv-analyzer logic', () => {
  it('infers column types, stats, missing counts, and IQR outliers', () => {
    const csv = 'item,val\nA,10\nB,12\nC,11\nD,13\nE,100\nF,';
    const rep = analyzeCsvColumns(csv);
    expect(rep.rowCount).toBe(6);
    const valCol = rep.profiles[1];
    expect(valCol.kind).toBe('number');
    expect(valCol.missing).toBe(1);
    expect(valCol.outlierCount).toBe(1);
  });
});
