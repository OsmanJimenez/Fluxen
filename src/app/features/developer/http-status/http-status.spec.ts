import { describe, expect, it } from 'vitest';
import { filterHttpStatuses } from './http-status.logic';
describe('http-status logic', () => {
  it('finds 429 Too Many Requests', () => {
    expect(filterHttpStatuses('429')[0].text).toBe('Too Many Requests');
  });
});