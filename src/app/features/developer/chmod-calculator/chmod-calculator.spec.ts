import { describe, expect, it } from 'vitest';
import { computeChmod } from './chmod-calculator.logic';
describe('chmod-calculator logic', () => {
  it('computes 755 symbolic and umask', () => {
    expect(computeChmod(7, 5, 5)).toEqual({ octal: '755', symbolic: 'rwxr-xr-x', command: 'chmod 755 archivo', umask: '0022' });
  });
});