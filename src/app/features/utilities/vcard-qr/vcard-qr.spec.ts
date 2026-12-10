import { describe, expect, it } from 'vitest';
import { buildVCardQr } from './vcard-qr.logic';
describe('vcard-qr logic', () => {
  it('encodes vCard 3.0 payload into QR SVG', () => {
    const r = buildVCardQr({ fullName: 'Ada', org: 'Lab', phone: '123', email: 'a@b.c', url: '' });
    expect(r.payload).toContain('BEGIN:VCARD');
    expect(r.svg).toContain('<svg');
  });
});