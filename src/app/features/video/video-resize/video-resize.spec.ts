import { describe, expect, it } from 'vitest';
import { resizeVideoFile } from './video-resize.logic';

describe('video-resize logic', () => {
  it('exports even-dimension video resize processor', () => {
    expect(typeof resizeVideoFile).toBe('function');
  });
});
