import { describe, expect, it } from 'vitest';
import { buildCssButton } from './css-button-generator.logic';

describe('css-button-generator.logic', () => {
  it('generates distinct styles for solid, outline, soft, and neo-brutal variants', () => {
    const base = {
      label: 'Test',
      accentHex: '#2563eb',
      textHex: '#ffffff',
      paddingY: 12,
      paddingX: 20,
      radiusPx: 8,
      fontSizePx: 14,
      hoverEffect: 'lift' as const,
    };

    expect(buildCssButton({ ...base, variant: 'outline' }).background).toBe('transparent');
    expect(buildCssButton({ ...base, variant: 'soft' }).background).toContain('rgba(37, 99, 235,');
    expect(buildCssButton({ ...base, variant: 'neo-brutal' }).boxShadow).toBe('4px 4px 0px #0f172a');
    expect(buildCssButton({ ...base, variant: 'solid', hoverEffect: 'glow' }).cssCode).toContain(
      '.btn-custom:hover',
    );
  });
});
