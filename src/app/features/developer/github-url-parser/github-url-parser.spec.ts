import { describe, expect, it } from 'vitest';
import { parseGithubUrl } from './github-url-parser.logic';
describe('github-url-parser logic', () => {
  it('extracts owner, repo, branch and raw URL', () => {
    const r = parseGithubUrl('https://github.com/OsmanJimenez/Fluxen/blob/main/README.md');
    expect(r.owner).toBe('OsmanJimenez');
    expect(r.rawUrl).toBe('https://raw.githubusercontent.com/OsmanJimenez/Fluxen/main/README.md');
  });
});