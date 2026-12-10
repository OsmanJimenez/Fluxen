import { describe, expect, it } from 'vitest';
import { formatShotFileName } from './webcam-photo.logic';

describe('webcam-photo.logic', () => {
  it('formats deterministic timestamped PNG filenames for captured webcam shots', () => {
    const d = new Date(2026, 0, 5, 9, 7, 3);
    expect(formatShotFileName(d)).toBe('webcam-20260105-090703.png');
  });
});
