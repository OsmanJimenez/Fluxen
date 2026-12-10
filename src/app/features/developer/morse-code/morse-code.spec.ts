import { describe, expect, it } from 'vitest';
import { encodeMorse, decodeMorse } from './morse-code.logic';
describe('morse-code logic', () => {
  it('round-trips encode and decode accurately', () => {
    const enc = encodeMorse("SOS");
    expect(enc).toBe("... --- ...");
    expect(decodeMorse(enc)).toBe("SOS");
  });
});