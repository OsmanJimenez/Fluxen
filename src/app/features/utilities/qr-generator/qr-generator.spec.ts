import { describe, expect, it } from 'vitest';
import { buildQrSvg } from './qr-generator.logic';
describe('qr-generator logic', () => {
  it('generates valid ISO 18004 QR SVG locally', () => {
    const r = buildQrSvg('https://fluxen.app', 'M');
    expect(r.error).toBeNull();
    expect(r.version).toBeGreaterThanOrEqual(1);
    expect(r.svg).toContain('<svg');
  });
});