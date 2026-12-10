import { describe, expect, it } from 'vitest';
import { estimateReadingAndSpeakingTime } from './reading-time.logic';
describe('reading-time logic', () => {
  it('estimates exact reading and speaking seconds from word count and WPM', () => {
    const sample = Array(220).fill('word').join(' ');
    const r = estimateReadingAndSpeakingTime(sample, 220, 110);
    expect(r.readSeconds).toBe(60);
    expect(r.speakSeconds).toBe(120);
  });
});
