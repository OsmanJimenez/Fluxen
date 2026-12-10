import { describe, expect, it } from 'vitest';
import { buildConventionalCommit } from './conventional-commit.logic';
describe('conventional-commit logic', () => {
  it('formats scope and breaking change footer', () => {
    const m = buildConventionalCommit('feat', 'api', true, 'drop v1', '');
    expect(m.startsWith('feat(api)!: drop v1')).toBe(true);
    expect(m).toContain('BREAKING CHANGE:');
  });
});