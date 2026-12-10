import { describe, expect, it } from 'vitest';
import { convertVideoContainer } from './video-convert.logic';

describe('video-convert logic', () => {
  it('exports container transcoding helper for MP4/WebM', () => {
    expect(typeof convertVideoContainer).toBe('function');
  });
});
