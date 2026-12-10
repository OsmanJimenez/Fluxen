import { describe, expect, it } from 'vitest';
import { filterGitRecipes } from './git-commands.logic';
describe('git-commands logic', () => {
  it('filters git recipes by keyword', () => {
    expect(filterGitRecipes('stash').length).toBeGreaterThanOrEqual(1);
  });
});