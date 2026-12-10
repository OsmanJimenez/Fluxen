import { describe, expect, it } from 'vitest';
import { FILM_GRAIN_MANIFEST } from './film-grain.definition';
import { applyFilmGrain } from './film-grain.processor';

describe('Feature: film-grain (Decoupled Vertical Slice)', () => {
  it('declares its own manifest and executes real pixel transformation', () => {
    expect(FILM_GRAIN_MANIFEST.id).toBe('film-grain');
    const mid = new Uint8ClampedArray(16 * 4).fill(128);
    const out = applyFilmGrain(mid, 4, 4, 40);
    expect(out.some((v, idx) => idx % 4 === 0 && v !== 128)).toBe(true);
  });
});
