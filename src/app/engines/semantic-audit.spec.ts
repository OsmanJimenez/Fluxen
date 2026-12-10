import { describe, expect, it } from 'vitest';
import { ToolRegistryService } from '../core/registries/tool-registry.service';
import { inferToolIntent } from '../core/registries/recommendation-engine.service';
import { runDataStudioOperation } from './data/data-studio.engine';
import { runDesignSocialOperation } from './design/design-social.engine';
import { runDevTextOperation } from './dev/dev-text.engine';
import {
  applyPixelEffect,
  encodeIcoFromPng,
  extractDominantColors,
  imageToAscii,
  stripJpegMetadata,
} from './image/pixel-processors';
import { runCalculatorOperation } from './utilities/calculator.engine';

describe('Semantic Verification & Anti-False-Positive Audit', () => {
  it('applies real deterministic pixel transformations and rejects unknown ops', () => {
    // 2x2 synthetic RGBA image: Red, Green, White, Dark Gray
    const pixels = new Uint8ClampedArray([
      255, 0, 0, 255,
      20, 220, 20, 255,
      255, 255, 255, 255,
      40, 40, 40, 255,
    ]);

    const gray = applyPixelEffect(pixels, 2, 2, 'grayscale-image');
    expect(gray[0]).toBe(gray[1]);
    expect(gray[1]).toBe(gray[2]);
    expect(gray[0]).toBe(54); // Rec. 709 luma of (255, 0, 0)

    const inv = applyPixelEffect(pixels, 2, 2, 'invert-image');
    expect([inv[0], inv[1], inv[2]]).toEqual([0, 255, 255]);
    expect([inv[8], inv[9], inv[10]]).toEqual([0, 0, 0]);

    const sepia = applyPixelEffect(pixels, 2, 2, 'sepia-filter');
    expect(sepia[0]).toBeGreaterThan(sepia[2]); // warm red > blue

    const noWhite = applyPixelEffect(pixels, 2, 2, 'remove-white-background', { tolerance: 30 });
    expect(noWhite[11]).toBe(0); // white pixel alpha = 0
    expect(noWhite[3]).toBe(255); // red pixel stays opaque

    const noGreen = applyPixelEffect(pixels, 2, 2, 'green-screen-remover', { tolerance: 40 });
    expect(noGreen[7]).toBe(0); // green pixel alpha = 0
    expect(noGreen[3]).toBe(255); // red pixel stays opaque

    const thLow = applyPixelEffect(pixels, 2, 2, 'threshold-image', { threshold: 20 });
    const thHigh = applyPixelEffect(pixels, 2, 2, 'threshold-image', { threshold: 200 });
    expect(thLow[12]).toBe(255); // dark gray (40) > 20 => white
    expect(thHigh[12]).toBe(0); // dark gray (40) < 200 => black

    const pix = applyPixelEffect(pixels, 2, 2, 'image-pixelate', { pixelSize: 2 });
    // All 4 pixels in 2x2 block become identical average
    expect(pix[0]).toBe(pix[4]);
    expect(pix[4]).toBe(pix[8]);

    expect(() => applyPixelEffect(pixels, 2, 2, 'non-existent-effect')).toThrow();
  });

  it('strips JPEG APP1/EXIF segment without altering compressed SOS stream', () => {
    // Minimal synthetic JPEG: SOI + APP1(len=6: 'Exif') + SOS + payload + EOI
    const fakeJpeg = new Uint8Array([
      0xff, 0xd8, // SOI
      0xff, 0xe1, 0x00, 0x06, 0x45, 0x78, 0x69, 0x66, // APP1 EXIF
      0xff, 0xda, 0x00, 0x02, 0xaa, 0xbb, // SOS + data
      0xff, 0xd9, // EOI
    ]);
    const stripped = stripJpegMetadata(fakeJpeg);
    expect(stripped[0]).toBe(0xff);
    expect(stripped[1]).toBe(0xd8);
    // APP1 marker (0xE1) must be gone
    expect(stripped[2]).toBe(0xff);
    expect(stripped[3]).toBe(0xda);
    expect(stripped[stripped.length - 1]).toBe(0xd9);
    expect(stripped.length).toBeLessThan(fakeJpeg.length);
  });

  it('encodes valid ICO header, extracts dominant colors, and converts to ASCII', () => {
    const fakePng = new Uint8Array([0x89, 0x50, 0x4e, 0x47]);
    const ico = encodeIcoFromPng(fakePng, 32, 32);
    expect(ico[2]).toBe(1); // ICO type
    expect(ico[6]).toBe(32); // width
    expect(ico.length).toBe(22 + fakePng.length);

    const solidBlue = new Uint8ClampedArray(64 * 4);
    for (let i = 0; i < solidBlue.length; i += 4) {
      solidBlue[i] = 32; solidBlue[i + 1] = 96; solidBlue[i + 2] = 240; solidBlue[i + 3] = 255;
    }
    const colors = extractDominantColors(solidBlue, 3);
    expect(colors[0].hex).toBe('#2060f0');
    expect(imageToAscii(solidBlue, 8, 8, 8).length).toBeGreaterThan(0);
  });

  it('enforces zero silent fallbacks across Calculator, DevText, Design, and DataStudio', () => {
    expect(() => runCalculatorOperation('unknown-calc', {})).toThrow();
    expect(() => runDevTextOperation('unknown-dev', 'abc')).toThrow();
    expect(() => runDesignSocialOperation('unknown-design', {})).toThrow();
    expect(() => runDataStudioOperation('unknown-data', 'a,b\n1,2')).toThrow();

    // Verify new semantic operations produce real outputs
    expect(runCalculatorOperation('quadratic-solver', { a: 1, b: -5, c: 6 }).primaryValue).toContain('3');
    expect(runCalculatorOperation('rule-of-72', { a: 8 }).primaryValue).toContain('9');
    expect(runDevTextOperation('semver-parser', '2.5.1-rc.1').text).toContain('Siguiente minor: 2.6.0');
    expect(runDevTextOperation('sql-in-clause', '10, 20, 30').text).toBe('IN (10, 20, 30)');
    expect(runDataStudioOperation('csv-split-column', 'full\nAna Ruiz', { splitSeparator: ' ' }).headers).toEqual(['full_1', 'full_2']);
    expect(runDataStudioOperation('csv-chart', 'mes,ventas\nEne,100\nFeb,250').text).toContain('<svg');
    expect(runDesignSocialOperation('css-blob-generator', { radius: 20 }).code).toContain('border-radius:');
  });

  it('exposes real per-tool parameters and honestly flags blocked tools', () => {
    const registry = new ToolRegistryService();
    expect(registry.getTool('image-crop')?.parameters.length).toBeGreaterThanOrEqual(4);
    expect(registry.getTool('image-rotate')?.parameters.length).toBeGreaterThanOrEqual(1);
    expect(registry.getTool('image-watermark')?.parameters.length).toBeGreaterThanOrEqual(2);
    expect(registry.getTool('pdf-watermark')?.parameters.length).toBeGreaterThanOrEqual(1);

    // Blocked tools must be marked blocked with explicit limitation, never available
    expect(registry.getTool('pdf-protect')?.availability).toBe('blocked');
    expect(registry.getTool('pdf-unlock')?.availability).toBe('blocked');
    expect(registry.getTool('gif-maker')?.availability).toBe('blocked');
    expect(registry.getAvailableTools().some((t) => t.id === 'pdf-protect')).toBe(false);

    // Intent classification check
    expect(inferToolIntent(registry.getTool('image-compress')!)).toBe('optimize');
    expect(inferToolIntent(registry.getTool('pdf-merge')!)).toBe('organize');
    expect(inferToolIntent(registry.getTool('remove-metadata')!)).toBe('protect');
  });
});
