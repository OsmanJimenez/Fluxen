import { describe, expect, it } from 'vitest';
import { bpmToIntervalMs } from './metronome.logic';
describe('metronome logic', () => {
  it('converts 120 BPM to 500 ms interval', () => {
    expect(bpmToIntervalMs(120)).toBe(500);
  });
});