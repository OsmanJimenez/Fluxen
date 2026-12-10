import { describe, expect, it } from 'vitest';
import { computeBrowserMockupSize } from './browser-mockup.logic';

describe('browser-mockup.logic', () => {
  it('adds 52px browser address-bar chrome plus outer padding', () => {
    const d = computeBrowserMockupSize(1200, 800, 60);
    expect(d.chromeTop).toBe(52);
    expect(d.width).toBe(1320);
    expect(d.height).toBe(972);
  });
});
