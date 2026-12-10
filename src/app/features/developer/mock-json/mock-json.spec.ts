import { describe, expect, it } from 'vitest';
import { generateMockJsonRecords } from './mock-json.logic';
describe('mock-json logic', () => {
  it('generates valid JSON records matching schema fields', () => {
    const parsed = JSON.parse(generateMockJsonRecords(3, 'id:id, email:email'));
    expect(parsed.length).toBe(3);
    expect(parsed[0].email).toContain('@example.com');
  });
});