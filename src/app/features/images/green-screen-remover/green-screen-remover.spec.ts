import { describe, expect, it } from 'vitest';
import { GREEN_SCREEN_REMOVER_MANIFEST } from './green-screen-remover.definition';
import { removeGreenScreen } from './green-screen-remover.processor';

describe('Feature: green-screen-remover (Decoupled Vertical Slice)', () => {
  it('declares its own manifest and executes real pixel transformation', () => {
    expect(GREEN_SCREEN_REMOVER_MANIFEST.id).toBe('green-screen-remover');
    const px = new Uint8ClampedArray([20, 220, 20, 255, 220, 40, 40, 255]);
    const out = removeGreenScreen(px, 2, 1, 45);
    expect(out[3]).toBe(0);
    expect(out[7]).toBe(255);
  });
});
