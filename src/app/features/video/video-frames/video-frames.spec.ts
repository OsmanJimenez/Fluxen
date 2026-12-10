import { describe, expect, it } from 'vitest';
import { parseTimestampsList } from './video-frames.logic';

describe('video-frames logic', () => {
  it('parses valid non-negative timestamp specifications', () => {
    expect(parseTimestampsList('0, 2.5, 10')).toEqual([0, 2.5, 10]);
  });
});
