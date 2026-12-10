import { describe, expect, it } from 'vitest';
import { simplifyRatio } from './ratio-calculator.logic';
describe('ratio-calculator logic', () => {
  it('simplifies 1920:1080 to 16:9', () => {
    expect(simplifyRatio(1920, 1080).simplified).toBe('16 : 9');
  });
});