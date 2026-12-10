import { describe, expect, it } from 'vitest';
import { convertPxRem } from './px-to-rem.logic';
describe('px-to-rem logic', () => {
  it('converts 24px with 16px root to 1.5rem', () => {
    expect(convertPxRem(24, 16).cssRem).toBe('1.5rem');
  });
});