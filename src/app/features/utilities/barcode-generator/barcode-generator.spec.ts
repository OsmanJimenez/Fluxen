import { describe, expect, it } from 'vitest';
import { generateBarcodeSvg } from './barcode-generator.logic';
describe('barcode-generator logic', () => {
  it('encodes code128 barcode with valid SVG', () => {
    const r = generateBarcodeSvg('FLUXEN-2026', 'code128');
    expect(r.error).toBeNull();
    expect(r.result?.svg).toContain('<svg');
  });
});