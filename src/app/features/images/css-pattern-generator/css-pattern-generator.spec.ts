import { describe, expect, it } from 'vitest';
import { buildCssPattern } from './css-pattern-generator.logic';

describe('css-pattern-generator.logic', () => {
  it('generates pure CSS gradient patterns without images or SVGs', () => {
    const grid = buildCssPattern({ type: 'grid', sizePx: 20, fgColor: '#334155', bgColor: '#0f172a' });
    expect(grid.cssCode).toContain('background-size: 20px 20px;');
    expect(grid.cssCode).toContain('linear-gradient');

    const dots = buildCssPattern({ type: 'dots', sizePx: 16, fgColor: '#fff', bgColor: '#000' });
    expect(dots.backgroundImage).toContain('radial-gradient');
  });
});
