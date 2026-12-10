import { describe, expect, it } from 'vitest';
import { convertCsvToJson } from './csv-to-json.logic';

describe('csv-to-json logic', () => {
  it('converts CSV into typed JSON objects', () => {
    const parsed = JSON.parse(convertCsvToJson('name,price,active\nPen,2.5,true', true));
    expect(parsed).toEqual([{ name: 'Pen', price: 2.5, active: true }]);
  });
});
