import { describe, expect, it } from 'vitest';
import { buildWifiQr } from './wifi-qr.logic';
describe('wifi-qr logic', () => {
  it('escapes special characters and renders WIFI QR SVG', () => {
    const r = buildWifiQr('My;Net', 'p:ss', 'WPA', false);
    expect(r.payload).toBe('WIFI:T:WPA;S:My\\;Net;P:p\\:ss;H:false;;');
    expect(r.svg).toContain('<svg');
  });
});