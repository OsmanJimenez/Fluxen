import { describe, expect, it } from 'vitest';
import { parseHeaderLines } from './http-client.logic';
describe('http-client logic', () => {
  it('parses HTTP header lines cleanly', () => {
    expect(parseHeaderLines('Accept: application/json\nX-Test: 123')).toEqual({ Accept: 'application/json', 'X-Test': '123' });
  });
});