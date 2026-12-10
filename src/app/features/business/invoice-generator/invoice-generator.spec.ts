import { describe, expect, it } from 'vitest';
import { computeDocumentSummary, DEFAULT_PAYLOAD, renderDocumentHtml } from './invoice-generator.logic';

describe('invoice-generator logic', () => {
  it('computes exact commercial totals and renders printable HTML', () => {
    const totals = computeDocumentSummary(DEFAULT_PAYLOAD);
    const html = renderDocumentHtml(DEFAULT_PAYLOAD);
    expect(totals.total).toBeCloseTo(2755, 2);
    expect(html).toContain(DEFAULT_PAYLOAD.docNumber);
  });
});
