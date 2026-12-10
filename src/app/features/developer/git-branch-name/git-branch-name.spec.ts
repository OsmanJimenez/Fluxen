import { describe, expect, it } from 'vitest';
import { generateGitBranchName } from './git-branch-name.logic';
describe('git-branch-name logic', () => {
  it('normalizes accents and punctuation into valid git branch name', () => {
    expect(generateGitBranchName('feat', 'FLX-9', 'Añadir búsqueda rápida!')).toBe('feat/FLX-9-anadir-busqueda-rapida');
  });
});