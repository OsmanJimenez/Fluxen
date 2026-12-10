import { describe, expect, it } from 'vitest';
import { cleanCsvDataset } from './csv-cleaner.logic';

describe('csv-cleaner logic', () => {
  it('trims cells, deduplicates exact rows, and normalizes snake_case headers', () => {
    const res = cleanCsvDataset('Full Name, Age \n Ana , 30 \n Ana , 30 ', { trimCells: true, removeDuplicates: true, snakeCaseHeaders: true });
    expect(res.cleanedRows).toBe(1);
    expect(res.output).toBe('full_name,age\nAna,30');
  });
});
