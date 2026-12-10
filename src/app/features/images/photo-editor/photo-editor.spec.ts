import { describe, expect, it } from 'vitest';
import {
  DEFAULT_PHOTO_EDIT,
  buildPhotoFilterString,
} from './photo-editor.logic';

describe('photo-editor.logic', () => {
  it('builds a valid CSS/Canvas filter string honoring all photo adjustments', () => {
    const f = buildPhotoFilterString({
      ...DEFAULT_PHOTO_EDIT,
      brightnessPct: 120,
      contrastPct: 110,
      saturatePct: 130,
      hueDeg: -20,
      sepiaPct: 15,
      blurPx: 2,
    });
    expect(f).toContain('brightness(120%)');
    expect(f).toContain('contrast(110%)');
    expect(f).toContain('saturate(130%)');
    expect(f).toContain('hue-rotate(-20deg)');
    expect(f).toContain('sepia(15%)');
    expect(f).toContain('blur(2px)');
  });
});
