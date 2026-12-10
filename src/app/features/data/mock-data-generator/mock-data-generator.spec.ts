import { describe, expect, it } from 'vitest';
import { generateMockRecords } from './mock-data-generator.logic';

describe('mock-data-generator logic', () => {
  it('generates requested number of structured mock user records', () => {
    const records = generateMockRecords(8);
    expect(records).toHaveLength(8);
    expect(records[0].id).toBe('usr_0001');
    expect(records[0].score).toBeGreaterThanOrEqual(1);
    expect(records[0].score).toBeLessThanOrEqual(100);
  });
});
