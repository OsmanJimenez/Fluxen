import { describe, expect, it } from 'vitest';
import { generateBarcodeSvg } from './upc-barcode.logic';
describe('upc-barcode logic', () => {
  it('encodes upca barcode with valid SVG', () => {
    const r = generateBarcodeSvg('03600029145', 'upca');
    expect(r.error).toBeNull();
    expect(r.result?.svg).toContain('<svg');
  });
});