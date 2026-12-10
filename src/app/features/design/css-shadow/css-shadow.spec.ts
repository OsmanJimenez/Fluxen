import { describe, expect, it } from 'vitest';
import {
  buildBoxShadowCss,
  buildBoxShadowValue,
  hexWithOpacityToRgba,
} from './css-shadow.logic';

describe('css-shadow.logic', () => {
  it('converts HEX + opacity into rgba()', () => {
    expect(hexWithOpacityToRgba('#2563eb', 0.5)).toBe('rgba(37, 99, 235, 0.5)');
  });

  it('builds multi-layer CSS box-shadow including inset keyword', () => {
    const css = buildBoxShadowCss([
      { id: '1', x: 0, y: 4, blur: 12, spread: -2, color: '#000000', opacity: 0.25, inset: false },
      { id: '2', x: 0, y: 1, blur: 0, spread: 0, color: '#ffffff', opacity: 0.4, inset: true },
    ]);
    expect(css).toContain('0px 4px 12px -2px rgba(0, 0, 0, 0.25)');
    expect(css).toContain('inset 0px 1px 0px 0px rgba(255, 255, 255, 0.4)');
  });

  it('returns none when layers list is empty', () => {
    expect(buildBoxShadowValue([])).toBe('none');
  });
});
