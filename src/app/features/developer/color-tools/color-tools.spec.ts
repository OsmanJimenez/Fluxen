import { describe, expect, it } from 'vitest';
import { convertHexColor } from './color-tools.logic';
describe('color-tools logic', () => {
  it('converts HEX to RGB and HSL accurately', () => {
    expect(convertHexColor('#ff0000')).toEqual({ hex: '#FF0000', rgb: 'rgb(255, 0, 0)', hsl: 'hsl(0, 100%, 50%)' });
  });
});