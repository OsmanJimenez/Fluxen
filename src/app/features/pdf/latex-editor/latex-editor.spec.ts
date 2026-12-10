import { describe, expect, it } from 'vitest';
import { getLatexCapabilityStatus } from './latex-editor.logic';

describe('latex-editor capability status', () => {
  it('honestly reports unavailable TeX Live WASM engine without faking compilation', () => {
    const status = getLatexCapabilityStatus();
    expect(status.available).toBe(false);
    expect(status.reason).toContain('TeX Live');
  });
});
