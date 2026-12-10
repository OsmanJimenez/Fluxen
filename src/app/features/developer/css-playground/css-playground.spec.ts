import { describe, expect, it } from 'vitest';
import { buildCssPreviewDoc } from './css-playground.logic';
describe('css-playground logic', () => {
  it('combines HTML and CSS into standalone srcdoc document', () => {
    const doc = buildCssPreviewDoc('<p>Hi</p>', 'p{color:red}');
    expect(doc).toContain('<style>'); expect(doc).toContain('p{color:red}');
  });
});