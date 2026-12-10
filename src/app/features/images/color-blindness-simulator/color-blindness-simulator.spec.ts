import { describe, expect, it } from 'vitest';
import {
  simulateCvdBuffer,
  simulateCvdHex,
} from './color-blindness-simulator.logic';

describe('color-blindness-simulator.logic', () => {
  it('transforms red/green channels under protanopia/deuteranopia and desaturates under achromatopsia', () => {
    expect(simulateCvdHex('#ef4444', 'normal')).toBe('#ef4444');
    expect(simulateCvdHex('#ef4444', 'protanopia')).not.toBe('#ef4444');

    const red = new Uint8ClampedArray([255, 0, 0, 255]);
    const gray = simulateCvdBuffer(red, 'achromatopsia');
    expect(gray[0]).toBe(gray[1]);
    expect(gray[1]).toBe(gray[2]);
  });
});
