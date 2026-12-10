import { describe, expect, it } from 'vitest';
import { buildBase64Output } from './image-to-base64.logic';

describe('image-to-base64.logic', () => {
  it('builds Data URI, raw base64, HTML img tag, and CSS background-image', () => {
    const res = buildBase64Output('logo.png', 'image/png', 12, 'data:image/png;base64,iVBORw==');
    expect(res.rawBase64).toBe('iVBORw==');
    expect(res.base64Length).toBe(8);
    expect(res.htmlTag).toBe('<img src="data:image/png;base64,iVBORw==" alt="logo.png" />');
    expect(res.cssRule).toBe('background-image: url("data:image/png;base64,iVBORw==");');
  });
});
