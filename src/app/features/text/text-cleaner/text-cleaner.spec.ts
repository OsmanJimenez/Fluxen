import { describe, expect, it } from 'vitest';
import { cleanPlainText } from './text-cleaner.logic';
describe('text-cleaner logic', () => {
  it('removes zero-width chars, normalizes quotes, collapses spaces and excess blank lines', () => {
    expect(cleanPlainText(' “a”\u200B   b \n\n\n c ')).toBe('"a" b\n\nc');
  });
});
