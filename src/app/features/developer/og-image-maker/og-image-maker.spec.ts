import { describe, expect, it } from 'vitest';
import { renderOgSvg } from './og-image-maker.logic';
describe('og-image-maker logic', () => {
  it('renders 1200x630 Open Graph SVG with escaped title', () => {
    const svg = renderOgSvg('A & B', 'Sub', '#000', '#0af');
    expect(svg).toContain('viewBox="0 0 1200 630"');
    expect(svg).toContain('A &amp; B');
  });
});