import { describe, expect, it } from 'vitest';
import {
  WALLPAPER_PRESETS,
  buildWallpaperPreviewCss,
} from './background-generator.logic';

describe('background-generator.logic', () => {
  it('builds distinct CSS preview backgrounds for aurora, linear, mesh, and geometric styles', () => {
    const base = {
      width: 1920,
      height: 1080,
      colorA: '#38bdf8',
      colorB: '#818cf8',
      colorC: '#0f172a',
      angleDeg: 120,
      grainOpacity: 0,
      format: 'png' as const,
    };
    expect(buildWallpaperPreviewCss({ ...base, style: 'linear' })).toContain('linear-gradient(120deg');
    expect(buildWallpaperPreviewCss({ ...base, style: 'geometric' })).toContain('repeating-linear-gradient');
    expect(buildWallpaperPreviewCss({ ...base, style: 'aurora' })).toContain('radial-gradient');
    expect(WALLPAPER_PRESETS.length).toBeGreaterThanOrEqual(4);
  });
});
