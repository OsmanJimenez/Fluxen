import { describe, expect, it } from 'vitest';
import { generateUuidBatch } from './uuid-generator.logic';
describe('uuid-generator logic', () => {
  it('generates RFC 4122 v4 UUIDs', () => {
    const list = generateUuidBatch(3);
    expect(list.every((u) => /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(u))).toBe(true);
  });
});