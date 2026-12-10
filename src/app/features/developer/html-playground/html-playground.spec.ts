import { describe, expect, it } from 'vitest';
import { buildSandboxHtmlDoc } from './html-playground.logic';
describe('html-playground logic', () => {
  it('assembles sandboxed HTML/CSS/JS document', () => {
    const doc = buildSandboxHtmlDoc('<div>ok</div>', 'div{}', 'console.log(1)');
    expect(doc).toContain('<div>ok</div>');
    expect(doc).toContain('console.log(1)');
  });
});