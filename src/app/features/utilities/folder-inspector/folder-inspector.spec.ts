import { describe, expect, it } from 'vitest';
import { summarizeByExtension } from './folder-inspector.logic';
describe('folder-inspector logic', () => {
  it('groups files by extension with counts and bytes', () => {
    const rows = summarizeByExtension([{ name: 'a.png', size: 10 }, { name: 'b.png', size: 20 }, { name: 'c.pdf', size: 50 }]);
    expect(rows[0]).toEqual({ ext: 'png', count: 2, bytes: 30 });
  });
});