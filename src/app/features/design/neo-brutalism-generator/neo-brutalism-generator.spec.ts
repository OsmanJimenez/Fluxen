import { describe, expect, it } from 'vitest';
import { buildNeoBrutalStyles } from './neo-brutalism-generator.logic';

describe('neo-brutalism-generator.logic', () => {
  it('generates hard 0-blur shadow and tactile hover/active CSS rules', () => {
    const res = buildNeoBrutalStyles({
      surfaceHex: '#fde047',
      inkHex: '#0f172a',
      borderPx: 3,
      shadowX: 6,
      shadowY: 6,
      radiusPx: 4,
      tactileHover: true,
    });
    expect(res.boxShadow).toBe('6px 6px 0px #0f172a');
    expect(res.cssCode).toContain('.neo-brutal:hover');
    expect(res.cssCode).toContain('transform: translate(6px, 6px);');
  });

  it('omits hover/active rules when tactileHover is disabled', () => {
    const res = buildNeoBrutalStyles({
      surfaceHex: '#6ee7b7',
      inkHex: '#0f172a',
      borderPx: 3,
      shadowX: 4,
      shadowY: 4,
      radiusPx: 0,
      tactileHover: false,
    });
    expect(res.cssCode).not.toContain(':hover');
  });
});
