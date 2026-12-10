import { describe, expect, it } from 'vitest';
import { generateBarcodeSvg } from './ean-barcode.logic';
describe('ean-barcode logic', () => {
  it('encodes ean13 barcode with valid SVG', () => {
    const r = generateBarcodeSvg('590123412345', 'ean13');
    expect(r.error).toBeNull();
    expect(r.result?.svg).toContain('<svg');
  });
});