import { describe, expect, it } from 'vitest';
import { inspectPdfColorSpaces } from './pdf-color-space.logic';

describe('pdf-color-space logic', () => {
  it('detects DeviceRGB, DeviceCMYK, and /Type /Annot tokens', () => {
    const sample = new TextEncoder().encode('%PDF-1.7 /ColorSpace /DeviceCMYK /ColorSpace /DeviceRGB /Type /Annot');
    const rep = inspectPdfColorSpaces(sample);
    expect(rep.hasCmyk).toBe(true);
    expect(rep.hasRgb).toBe(true);
    expect(rep.annotationCount).toBe(1);
  });
});
