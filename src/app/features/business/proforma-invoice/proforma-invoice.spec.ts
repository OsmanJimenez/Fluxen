import { describe, expect, it } from 'vitest';
import { computeDocumentSummary, DEFAULT_PAYLOAD, renderDocumentHtml } from './proforma-invoice.logic';

describe('proforma-invoice logic', () => {
  it('computes exact commercial totals and renders printable HTML', () => {
    const totals = computeDocumentSummary(DEFAULT_PAYLOAD);
    const html = renderDocumentHtml(DEFAULT_PAYLOAD);
    expect(totals.total).toBeCloseTo(1550, 2);
    expect(html).toContain(DEFAULT_PAYLOAD.docNumber);
  });
});
