import { describe, expect, it } from 'vitest';
import { visualizeWhitespace } from './whitespace-visualizer.logic';
describe('whitespace-visualizer logic', () => {
  it('reveals tabs, spaces, NBSP and zero-width characters', () => {
    const r = visualizeWhitespace('a\tb\u00a0c\u200bd');
    expect(r.tabs).toBe(1); expect(r.nbsp).toBe(1); expect(r.zwsp).toBe(1);
  });
});