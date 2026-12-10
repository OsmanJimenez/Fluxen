import { describe, expect, it } from 'vitest';
import { STUDIO_FRAME_MODES, computeStudioDimensions } from './screenshot-studio.logic';

describe('screenshot-studio.logic', () => {
  it('supports all 6 studio frame modes with accurate dimension calculations', () => {
    expect(STUDIO_FRAME_MODES).toHaveLength(6);
    expect(computeStudioDimensions(1000, 600, 'studio', 50)).toMatchObject({
      width: 1100,
      height: 700,
      chromeTop: 0,
    });
  });
});
