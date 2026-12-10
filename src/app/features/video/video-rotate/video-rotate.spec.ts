import { describe, expect, it } from 'vitest';
import { rotateVideoFile } from './video-rotate.logic';

describe('video-rotate logic', () => {
  it('exports video rotation processor for 90/180/270 degrees', () => {
    expect(typeof rotateVideoFile).toBe('function');
  });
});
