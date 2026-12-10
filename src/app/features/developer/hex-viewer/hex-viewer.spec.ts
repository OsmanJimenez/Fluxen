import { describe, expect, it } from 'vitest';
import { formatHexDump } from './hex-viewer.logic';
describe('hex-viewer logic', () => {
  it('renders offset, hex bytes and printable ASCII columns', () => {
    const out = formatHexDump(new Uint8Array([0x41, 0x42, 0x00]));
    expect(out).toContain('00000000  41 42 00');
    expect(out).toContain('|AB.|');
  });
});