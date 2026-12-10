import { describe, expect, it } from 'vitest';
import { generateMarkdownToc } from './markdown-toc.logic';
describe('markdown-toc logic', () => {
  it('generates nested GitHub-style anchor TOC from Markdown headings', () => {
    expect(generateMarkdownToc('# Guía\n## Uso Rápido')).toBe('- [Guía](#guia)\n  - [Uso Rápido](#uso-rapido)');
  });
});
