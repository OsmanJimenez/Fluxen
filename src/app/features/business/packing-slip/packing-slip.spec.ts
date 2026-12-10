import { describe, expect, it } from 'vitest';
import { computeDocumentSummary, DEFAULT_PAYLOAD, renderDocumentHtml } from './packing-slip.logic';

describe('packing-slip logic', () => {
  it('computes exact commercial totals and renders printable HTML', () => {
    const totals = computeDocumentSummary(DEFAULT_PAYLOAD);
    const html = renderDocumentHtml(DEFAULT_PAYLOAD);
    expect(totals.totalShipped).toBe(13);
    expect(html).not.toContain('Precio unit.');
  });
});
