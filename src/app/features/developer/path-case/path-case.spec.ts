import { describe, expect, it } from 'vitest';
import { toPathCase } from './path-case.logic';
describe('path-case logic', () => {
  it('transforms input accurately', () => {
    expect(toPathCase("user profile settings")).toBe("user/profile/settings");
  });
});