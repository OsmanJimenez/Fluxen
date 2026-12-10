import { describe, expect, it } from 'vitest';
import { inspectSemVer } from './semver-parser.logic';
describe('semver-parser logic', () => {
  it('extracts major, minor, patch, prerelease and build', () => {
    expect(inspectSemVer('1.2.3-alpha.1+exp.sha')).toEqual({ major: 1, minor: 2, patch: 3, prerelease: 'alpha.1', build: 'exp.sha' });
  });
});