import { describe, expect, it } from 'vitest';
import { computeSemVerOps } from './semver-calculator.logic';
describe('semver-calculator logic', () => {
  it('compares SemVer versions and computes bumps', () => {
    const r = computeSemVerOps('1.2.3', '1.10.0');
    expect(r.cmp).toBe('A < B');
    expect(r.nextMinor).toBe('1.3.0');
  });
});