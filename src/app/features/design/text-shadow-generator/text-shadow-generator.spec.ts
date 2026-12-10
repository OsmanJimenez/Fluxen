import { describe, expect, it } from 'vitest';
import {
  TEXT_SHADOW_PRESETS,
  buildTextShadowCss,
  buildTextShadowValue,
} from './text-shadow-generator.logic';

describe('text-shadow-generator.logic', () => {
  it('builds multi-layer text-shadow CSS with RGBA colors', () => {
    const css = buildTextShadowCss([
      { id: '1', x: 2, y: 2, blur: 0, color: '#000000', opacity: 1 },
      { id: '2', x: 0, y: 0, blur: 10, color: '#38bdf8', opacity: 0.5 },
    ]);
    expect(css).toContain('2px 2px 0px rgba(0, 0, 0, 1)');
    expect(css).toContain('0px 0px 10px rgba(56, 189, 248, 0.5)');
  });

  it('returns none when no layers are provided and ships valid presets', () => {
    expect(buildTextShadowValue([])).toBe('none');
    expect(TEXT_SHADOW_PRESETS.length).toBeGreaterThanOrEqual(4);
  });
});
