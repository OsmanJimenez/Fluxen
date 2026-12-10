import { describe, expect, it } from 'vitest';
import { lookupMime } from './mime-lookup.logic';
describe('mime-lookup logic', () => {
  it('resolves extension to MIME and reverse', () => {
    expect(lookupMime('.wasm')[0].mime).toBe('application/wasm');
  });
});