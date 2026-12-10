import { describe, expect, it } from 'vitest';
import { parseCsvTable } from '../../../infrastructure/data/csv-helpers';
import { generateMockCsv } from './mock-csv.logic';

describe('mock-csv logic', () => {
  it('generates exact requested number of synthetic CSV rows', () => {
    const csv = generateMockCsv(12);
    const parsed = parseCsvTable(csv);
    expect(parsed.headers).toEqual(['id', 'nombre', 'email', 'ciudad', 'monto_usd', 'activo']);
    expect(parsed.rows).toHaveLength(12);
  });
});
