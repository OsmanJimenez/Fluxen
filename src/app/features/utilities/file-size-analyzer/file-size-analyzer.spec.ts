import { describe, expect, it } from 'vitest';
import { analyzeFileSizes } from './file-size-analyzer.logic';
describe('file-size-analyzer logic', () => {
  it('sorts files descending by size and computes share percentages', () => {
    const r = analyzeFileSizes([{ name: 'a.txt', size: 100 }, { name: 'b.mp4', size: 300 }]);
    expect(r.items[0].name).toBe('b.mp4');
    expect(r.items[0].pct).toBeCloseTo(75, 2);
  });
});