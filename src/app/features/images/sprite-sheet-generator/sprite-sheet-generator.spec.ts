import { describe, expect, it } from 'vitest';
import {
  computeSpritePositions,
  formatSpriteCss,
} from './sprite-sheet-generator.logic';

describe('sprite-sheet-generator.logic', () => {
  it('computes grid atlas coordinates with padding and generates CSS background-position classes', () => {
    const layout = computeSpritePositions(
      [
        { name: 'play.png', width: 32, height: 32 },
        { name: 'pause.png', width: 32, height: 32 },
        { name: 'stop.png', width: 32, height: 32 },
      ],
      2,
      4,
    );
    expect(layout.sheetWidth).toBe(68);
    expect(layout.sheetHeight).toBe(68);
    expect(layout.frames[1]).toMatchObject({ name: 'pause', x: 36, y: 0 });
    expect(layout.frames[2]).toMatchObject({ name: 'stop', x: 0, y: 36 });

    const css = formatSpriteCss(layout.frames);
    expect(css).toContain('.sprite-pause');
    expect(css).toContain('background-position: -36px -0px;');
  });
});
