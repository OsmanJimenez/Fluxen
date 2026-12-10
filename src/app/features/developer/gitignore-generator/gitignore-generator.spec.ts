import { describe, expect, it } from 'vitest';
import { combineGitignores } from './gitignore-generator.logic';
describe('gitignore-generator logic', () => {
  it('combines selected templates cleanly', () => {
    const out = combineGitignores(['node', 'python']);
    expect(out).toContain('node_modules/');
    expect(out).toContain('__pycache__/');
  });
});