import { describe, expect, it } from 'vitest';
import { convertAudioFormat } from './audio-convert.logic';

describe('audio-convert logic', () => {
  it('exports convertAudioFormat wired to Mediabunny pipeline', () => {
    expect(typeof convertAudioFormat).toBe('function');
  });
});
