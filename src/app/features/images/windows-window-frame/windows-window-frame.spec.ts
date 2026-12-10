import { describe, expect, it } from 'vitest';
import { computeWindowsFrameSize } from './windows-window-frame.logic';

describe('windows-window-frame.logic', () => {
  it('adds 40px Windows title bar plus outer padding', () => {
    const d = computeWindowsFrameSize(1280, 720, 48);
    expect(d.chromeTop).toBe(40);
    expect(d.width).toBe(1376);
    expect(d.height).toBe(856);
  });
});
