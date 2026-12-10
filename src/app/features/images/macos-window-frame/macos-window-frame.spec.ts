import { describe, expect, it } from 'vitest';
import { computeMacosFrameSize } from './macos-window-frame.logic';

describe('macos-window-frame.logic', () => {
  it('adds 40px macOS title bar plus outer padding', () => {
    const d = computeMacosFrameSize(1000, 600, 50);
    expect(d.chromeTop).toBe(40);
    expect(d.width).toBe(1100);
    expect(d.height).toBe(740);
  });
});
