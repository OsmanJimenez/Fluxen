import { describe, expect, it } from 'vitest';
import { toBubbleUnicode } from './bubble-text.logic';
describe('bubble-text logic', () => {
  it('maps letters to Enclosed Alphanumerics circled characters', () => {
    expect(toBubbleUnicode('Ab')).toBe('Ⓐⓑ');
  });
});
