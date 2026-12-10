import { describe, expect, it } from 'vitest';
import { computeSplitGrid } from './image-split.logic';

describe('image-split.logic', () => {
  it('partitions image into exact rows x cols tiles covering full dimensions without gaps', () => {
    const tiles = computeSplitGrid(901, 600, 2, 3, 'png');
    expect(tiles).toHaveLength(6);
    const firstRowWidth = tiles.slice(0, 3).reduce((s, t) => s + t.sw, 0);
    expect(firstRowWidth).toBe(901);
    expect(tiles[5].fileName).toBe('tile-r2-c3.png');
  });
});
