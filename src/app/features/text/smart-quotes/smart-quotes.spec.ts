import { describe, expect, it } from 'vitest';
import { convertSmartQuotesToStraight } from './smart-quotes.logic';
describe('smart-quotes logic', () => {
  it('replaces curly quotes, guillemets, ellipsis, and dashes with ASCII equivalents', () => {
    expect(convertSmartQuotesToStraight('“Hola” ‘mundo’—ok…')).toBe(`"Hola" 'mundo'-ok...`);
  });
});
