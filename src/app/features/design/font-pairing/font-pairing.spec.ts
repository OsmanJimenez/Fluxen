import { describe, expect, it } from 'vitest';
import {
  FONT_PAIR_PRESETS,
  FONT_STACKS,
  buildFontPairingCss,
  findFontStack,
} from './font-pairing.logic';

describe('font-pairing.logic', () => {
  it('resolves curated font stacks and falls back safely for unknown ids', () => {
    expect(findFontStack('editorial-serif').category).toBe('serif');
    expect(findFontStack('non-existent').id).toBe(FONT_STACKS[0].id);
  });

  it('references valid heading and body stack ids in every preset', () => {
    const validIds = new Set(FONT_STACKS.map((s) => s.id));
    for (const preset of FONT_PAIR_PRESETS) {
      expect(validIds.has(preset.headingId)).toBe(true);
      expect(validIds.has(preset.bodyId)).toBe(true);
    }
  });

  it('builds complete CSS rules with custom properties, sizes, and tracking', () => {
    const css = buildFontPairingCss({
      headingStack: 'Georgia, serif',
      bodyStack: 'system-ui, sans-serif',
      headingWeight: 700,
      headingSizePx: 42,
      bodySizePx: 17,
      lineHeight: 1.6,
      headingTrackingEm: -0.02,
    });
    expect(css).toContain('--font-heading: Georgia, serif;');
    expect(css).toContain('--font-body: system-ui, sans-serif;');
    expect(css).toContain('font-size: 42px;');
    expect(css).toContain('font-size: 17px;');
    expect(css).toContain('letter-spacing: -0.02em;');
  });
});
