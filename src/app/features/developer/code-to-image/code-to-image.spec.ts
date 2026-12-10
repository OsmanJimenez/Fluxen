import { describe, expect, it } from 'vitest';
import { renderCodeCardSvg } from './code-to-image.logic';
describe('code-to-image logic', () => {
  it('renders code lines into crisp SVG card', () => {
    const svg = renderCodeCardSvg('const x = 1;', 'demo.ts');
    expect(svg).toContain('demo.ts');
    expect(svg).toContain('const x = 1;');
  });
});