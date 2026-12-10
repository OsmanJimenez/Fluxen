import { describe, expect, it } from 'vitest';
import { isBarcodeDetectorSupported } from './qr-scanner.logic';
describe('qr-scanner logic', () => {
  it('checks BarcodeDetector capability safely', () => {
    expect(typeof isBarcodeDetectorSupported()).toBe('boolean');
  });
});