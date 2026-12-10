import { describe, expect, it } from 'vitest';
import { toBoldUnicode } from './bold-text-generator.logic';
describe('bold-text-generator logic', () => {
  it('maps ASCII letters and digits to Mathematical Bold Unicode symbols', () => {
    expect(toBoldUnicode('Ab1')).toBe('𝐀𝐛𝟏');
  });
});
