import { describe, expect, it } from 'vitest';
import { buildJsConsoleSandbox } from './javascript-playground.logic';
describe('javascript-playground logic', () => {
  it('enforces CSP default-src none in sandboxed runner', () => {
    const doc = buildJsConsoleSandbox('console.log(42);');
    expect(doc).toContain("default-src 'none'");
    expect(doc).toContain('console.log(42);');
  });
});