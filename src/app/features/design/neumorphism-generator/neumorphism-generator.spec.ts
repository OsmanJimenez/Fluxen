import { describe, expect, it } from 'vitest';
import {
  adjustHexLuminance,
  buildNeumorphismStyles,
} from './neumorphism-generator.logic';

describe('neumorphism-generator.logic', () => {
  it('darkens and lightens base HEX color for dual soft shadows', () => {
    const darker = adjustHexLuminance('#808080', -0.2);
    const lighter = adjustHexLuminance('#808080', 0.2);
    expect(darker).not.toBe('#808080');
    expect(lighter).not.toBe('#808080');
    expect(darker).not.toBe(lighter);
  });

  it('produces inset shadows for pressed mode and gradient backgrounds for concave/convex', () => {
    const pressed = buildNeumorphismStyles({
      baseHex: '#e0e5ec',
      shape: 'pressed',
      lightDirection: 'top-left',
      distancePx: 12,
      blurPx: 24,
      intensity: 0.15,
      radiusPx: 20,
    });
    expect(pressed.boxShadow).toContain('inset 12px 12px 24px');

    const concave = buildNeumorphismStyles({
      baseHex: '#e0e5ec',
      shape: 'concave',
      lightDirection: 'top-right',
      distancePx: 10,
      blurPx: 20,
      intensity: 0.15,
      radiusPx: 16,
    });
    expect(concave.background).toContain('linear-gradient(225deg,');
  });
});
