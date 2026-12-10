import { describe, expect, it } from 'vitest';
import { trimVideoSegment } from './video-trim.logic';

describe('video-trim logic', () => {
  it('validates endSec > startSec before invoking Mediabunny trim', async () => {
    await expect(trimVideoSegment(new File([''], 'v.mp4'), 10, 5)).rejects.toThrow(/mayor/);
  });
});
