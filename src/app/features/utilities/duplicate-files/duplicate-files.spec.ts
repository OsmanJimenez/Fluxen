import { describe, expect, it } from 'vitest';
import { groupDuplicateEntries, hashBytesSha256 } from './duplicate-files.logic';
describe('duplicate-files logic', () => {
  it('groups byte-identical files by SHA-256', async () => {
    const h1 = await hashBytesSha256(new Uint8Array([1, 2, 3]));
    const h2 = await hashBytesSha256(new Uint8Array([1, 2, 4]));
    const g = groupDuplicateEntries([{ name: 'a', size: 3, hash: h1 }, { name: 'b', size: 3, hash: h1 }, { name: 'c', size: 3, hash: h2 }]);
    expect(g.length).toBe(1);
    expect(g[0].wastedBytes).toBe(3);
  });
});