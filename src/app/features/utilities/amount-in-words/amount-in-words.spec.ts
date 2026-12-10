import { describe, expect, it } from 'vitest';
import { convertAmountToCheque } from './amount-in-words.logic';
describe('amount-in-words logic', () => {
  it('formats cheque amount with cents fraction', () => {
    expect(convertAmountToCheque(125.5, 'dollars')).toContain('One hundred twenty-five dollars');
    expect(convertAmountToCheque(125.5, 'dollars')).toContain('50/100');
  });
});