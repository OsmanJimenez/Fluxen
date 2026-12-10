import { describe, expect, it } from 'vitest';
import { compressVideoFile } from './video-compress.logic';

describe('video-compress logic', () => {
  it('exports bitrate/resolution video compression processor', () => {
    expect(typeof compressVideoFile).toBe('function');
  });
});
