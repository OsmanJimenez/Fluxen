import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { ALL_FEATURE_ENTRIES, FEATURE_MANIFESTS } from '../catalog/feature-manifests';

const APP_ROOT = path.resolve(process.cwd(), 'src/app');

function walkTsFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkTsFiles(full));
    } else if (entry.name.endsWith('.ts')) {
      results.push(full);
    }
  }
  return results;
}

describe('Architectural Boundaries & 546 Decoupled Features Integrity', () => {
  it('enforces infrastructure never imports from features, workspace, or monolithic engines', () => {
    const infraFiles = walkTsFiles(path.join(APP_ROOT, 'infrastructure'));
    expect(infraFiles.length).toBeGreaterThanOrEqual(3);

    for (const file of infraFiles) {
      const src = fs.readFileSync(file, 'utf8');
      expect(src).not.toMatch(/from\s+['"][^'"]*\/features\//);
      expect(src).not.toMatch(/from\s+['"][^'"]*\/workspace\//);
      expect(src).not.toMatch(/from\s+['"][^'"]*\/engines\//);
    }
  });

  it('verifies legacy monolithic universal-catalog.data.ts has been eliminated', () => {
    expect(
      fs.existsSync(path.join(APP_ROOT, 'core/registries/universal-catalog.data.ts'))
    ).toBe(false);
  });

  it('enforces 546 decoupled feature directories with own definition and standalone component', () => {
    expect(ALL_FEATURE_ENTRIES.length).toBe(546);
    expect(FEATURE_MANIFESTS.length).toBe(546);

    const ids = FEATURE_MANIFESTS.map((m) => m.id);
    const routes = FEATURE_MANIFESTS.map((m) => m.route);
    expect(new Set(ids).size).toBe(546);
    expect(new Set(routes).size).toBe(546);

    for (const m of FEATURE_MANIFESTS) {
      const featureDir = path.join(APP_ROOT, 'features', m.category, m.id);
      expect(fs.existsSync(path.join(featureDir, `${m.id}.definition.ts`))).toBe(true);
      expect(fs.existsSync(path.join(featureDir, `${m.id}.component.ts`))).toBe(true);
      expect(fs.existsSync(path.join(featureDir, 'README.md'))).toBe(true);
    }
  });

  it('enforces all 114 autonomous vertical slices have full DoD anatomy and zero monolithic imports', () => {
    const bespokeDirs = [
      'features/images/image-crop',
      'features/images/image-rotate',
      'features/images/blur-image',
      'features/images/grayscale-image',
      'features/images/sepia-filter',
      'features/images/invert-image',
      'features/images/duotone-generator',
      'features/images/posterize-image',
      'features/images/threshold-image',
      'features/images/solarize-image',
      'features/images/gamma-correction',
      'features/images/hue-shift',
      'features/images/colorize-image',
      'features/images/image-color-blindness',
      'features/images/sharpen-image',
      'features/images/emboss-image',
      'features/images/edge-detection',
      'features/images/photo-to-sketch',
      'features/images/vignette-effect',
      'features/images/film-grain',
      'features/images/halftone-generator',
      'features/images/image-pixelate',
      'features/images/pixel-art-maker',
      'features/images/image-redact',
      'features/images/remove-white-background',
      'features/images/remove-background',
      'features/images/green-screen-remover',
      'features/images/signature-extractor',
      'features/utilities/percentage-calculator',
      'features/data/json-formatter',
      // Etapa 1 — Design (21/21 complete)
      'features/design/aspect-ratio',
      'features/design/dpi-calculator',
      'features/design/spacing-calculator',
      'features/design/responsive-font-calculator',
      'features/design/type-scale',
      'features/design/font-pairing',
      'features/design/font-inspector',
      'features/design/gradient-generator',
      'features/design/palette-generator',
      'features/design/css-shadow',
      'features/design/text-shadow-generator',
      'features/design/border-radius',
      'features/design/glassmorphism-generator',
      'features/design/neumorphism-generator',
      'features/design/neo-brutalism-generator',
      'features/design/css-button-generator',
      'features/design/css-blob-generator',
      'features/design/css-noise-generator',
      'features/design/svg-tools',
      'features/design/svg-optimizer',
      'features/design/svg-inspector',
      // Etapa 2A — Images Transforms, Codecs & Batch (20/20 complete)
      'features/images/image-compress',
      'features/images/image-optimizer',
      'features/images/image-resize',
      'features/images/image-flip',
      'features/images/rounded-corners',
      'features/images/circle-crop',
      'features/images/svg-to-png',
      'features/images/image-convert',
      'features/images/avif-to-jpg',
      'features/images/avif-to-png',
      'features/images/bmp-to-png',
      'features/images/gif-to-png',
      'features/images/jpg-to-webp',
      'features/images/png-to-webp',
      'features/images/batch-compress',
      'features/images/batch-convert',
      'features/images/batch-resize',
      'features/images/batch-rotate',
      'features/images/batch-crop',
      'features/images/batch-images',
      // Etapa 2B — Images Inspection, Overlays, Stitching & Icons (21/21 complete)
      'features/images/image-dimensions',
      'features/images/image-metadata',
      'features/images/remove-metadata',
      'features/images/image-to-base64',
      'features/images/color-extractor',
      'features/images/image-palette',
      'features/images/image-compare',
      'features/images/image-viewer',
      'features/images/add-caption',
      'features/images/add-text-to-image',
      'features/images/meme-generator',
      'features/images/image-watermark',
      'features/images/image-border',
      'features/images/image-combine',
      'features/images/screenshot-stitch-horizontal',
      'features/images/screenshot-stitch-vertical',
      'features/images/image-split',
      'features/images/contact-sheet',
      'features/images/image-to-ico',
      'features/images/favicon-generator',
      'features/images/app-icon-generator',
      // Etapa 2C — Images Mockups, Generators & Utilities (22/22 complete)
      'features/images/browser-mockup',
      'features/images/macos-window-frame',
      'features/images/windows-window-frame',
      'features/images/laptop-mockup',
      'features/images/phone-mockup',
      'features/images/screenshot-studio',
      'features/images/placeholder-image',
      'features/images/text-favicon',
      'features/images/mesh-gradient-generator',
      'features/images/noise-texture-generator',
      'features/images/pattern-generator',
      'features/images/css-pattern-generator',
      'features/images/background-generator',
      'features/images/image-to-ascii',
      'features/images/sprite-sheet-generator',
      'features/images/color-blindness-simulator',
      'features/images/image-filters',
      'features/images/image-effects',
      'features/images/photo-editor',
      'features/images/image-transform',
      'features/images/webcam-photo',
      'features/images/pdf-images',
      // Etapa 3 — Archives (4/4) & Security (8/8) complete
      'features/archives/zip-browser',
      'features/archives/zip-create',
      'features/archives/zip-extract',
      'features/archives/zip-tool',
      'features/security/exif-remover',
      'features/security/exif-viewer',
      'features/security/jwt-inspect',
      'features/security/passphrase-generator',
      'features/security/password-generator',
      'features/security/pin-generator',
      'features/security/random-base64',
      'features/security/random-hex',
      // Etapa 4 — Social (16/16 complete)
      'features/social/caption-formatter',
      'features/social/hashtag-formatter',
      'features/social/instagram-post-image',
      'features/social/instagram-story-image',
      'features/social/line-break-formatter',
      'features/social/linkedin-banner-image',
      'features/social/linkedin-post-image',
      'features/social/profile-picture-maker',
      'features/social/social-character-counter',
      'features/social/social-image-maker',
      'features/social/social-image-resizer',
      'features/social/thread-splitter',
      'features/social/x-header-image',
      'features/social/x-post-image',
      'features/social/youtube-banner-image',
      'features/social/youtube-thumbnail-image',
      // Etapa 5 — Business (20/20 complete)
      'features/business/bill-generator',
      'features/business/break-even-calculator',
      'features/business/commission-calculator',
      'features/business/conversion-rate',
      'features/business/cpc-calculator',
      'features/business/cpm-calculator',
      'features/business/credit-note',
      'features/business/ctr-calculator',
      'features/business/expense-report',
      'features/business/invoice-generator',
      'features/business/invoice-hours',
      'features/business/markup-calculator',
      'features/business/packing-slip',
      'features/business/profit-margin',
      'features/business/proforma-invoice',
      'features/business/purchase-order',
      'features/business/quote-generator',
      'features/business/receipt-generator',
      'features/business/revenue-calculator',
      'features/business/roas-calculator',
      // Etapa 6A — Office (3/3) & PDF Core Page/Layout Ops (20/20)
      'features/office/word-to-pdf',
      'features/office/excel-to-pdf',
      'features/office/pptx-to-pdf',
      'features/pdf/text-to-pdf',
      'features/pdf/markdown-to-pdf',
      'features/pdf/html-to-pdf',
      'features/pdf/images-to-pdf',
      'features/pdf/pdf-merge',
      'features/pdf/pdf-split',
      'features/pdf/pdf-extract',
      'features/pdf/pdf-extract-odd-even',
      'features/pdf/pdf-delete-pages',
      'features/pdf/pdf-duplicate',
      'features/pdf/pdf-reverse',
      'features/pdf/pdf-reorder',
      'features/pdf/pdf-rotate',
      'features/pdf/pdf-interleave',
      'features/pdf/pdf-resize',
      'features/pdf/pdf-crop',
      'features/pdf/pdf-margins',
      'features/pdf/pdf-n-up',
      'features/pdf/pdf-booklet',
      'features/pdf/pdf-flatten',
      // Etapa 6B — PDF Stamping, Editing, Inspectors & honest BLOCKED latex-editor (23/23)
      'features/pdf/pdf-add-date',
      'features/pdf/pdf-bates',
      'features/pdf/pdf-page-numbers',
      'features/pdf/pdf-header-footer',
      'features/pdf/pdf-watermark',
      'features/pdf/pdf-sign',
      'features/pdf/pdf-annotate',
      'features/pdf/pdf-editor',
      'features/pdf/pdf-organizer',
      'features/pdf/pdf-studio',
      'features/pdf/pdf-compress',
      'features/pdf/pdf-remove-metadata',
      'features/pdf/pdf-compare',
      'features/pdf/pdf-inspector',
      'features/pdf/pdf-page-counter',
      'features/pdf/pdf-page-dimensions',
      'features/pdf/pdf-version',
      'features/pdf/pdf-fonts',
      'features/pdf/pdf-color-space',
      'features/pdf/pdf-attachments',
      'features/pdf/pdf-size-analyzer',
      'features/pdf/pdf-structure',
      'features/pdf/latex-editor',
      // Etapa 7 — Data (38/38 pending -> 39/39 total complete)
      'features/data/csv-analyzer',
      'features/data/csv-chart',
      'features/data/csv-cleaner',
      'features/data/csv-delimiter-converter',
      'features/data/csv-duplicates',
      'features/data/csv-formatter',
      'features/data/csv-merge-columns',
      'features/data/csv-missing',
      'features/data/csv-sort-filter',
      'features/data/csv-split-column',
      'features/data/csv-studio',
      'features/data/csv-to-json',
      'features/data/csv-to-sql',
      'features/data/csv-to-tsv',
      'features/data/csv-validator',
      'features/data/tsv-to-csv',
      'features/data/xlsx-to-csv',
      'features/data/percentile-calculator',
      'features/data/standard-deviation',
      'features/data/statistics-calculator',
      'features/data/json-diff',
      'features/data/json-escape',
      'features/data/json-unescape',
      'features/data/json-flatten',
      'features/data/json-unflatten',
      'features/data/json-minifier',
      'features/data/json-path',
      'features/data/json-schema',
      'features/data/json-sort-keys',
      'features/data/json-studio',
      'features/data/json-to-csv',
      'features/data/json-to-sql',
      'features/data/json-to-typescript',
      'features/data/json-validator',
      'features/data/json-viewer',
      'features/data/yaml-json',
      'features/data/mock-csv',
      'features/data/mock-data-generator',
      // Etapa 8 — Audio (17/17) & Video (16/16 non-blocked) complete
      'features/audio/audio-convert',
      'features/audio/audio-fade',
      'features/audio/audio-inspector',
      'features/audio/audio-joiner',
      'features/audio/audio-pitch',
      'features/audio/audio-spectrogram',
      'features/audio/audio-speed',
      'features/audio/audio-tempo',
      'features/audio/audio-trimmer',
      'features/audio/audio-volume',
      'features/audio/audio-waveform',
      'features/audio/normalize-audio',
      'features/audio/remove-silence',
      'features/audio/reverse-audio',
      'features/audio/stereo-to-mono',
      'features/audio/video-extract-audio',
      'features/audio/voice-recorder',
      'features/video/binaural-beats',
      'features/video/dtmf-generator',
      'features/video/frequency-sweep',
      'features/video/mute-video',
      'features/video/screen-recorder',
      'features/video/video-compress',
      'features/video/video-convert',
      'features/video/video-crop',
      'features/video/video-frames',
      'features/video/video-inspector',
      'features/video/video-resize',
      'features/video/video-rotate',
      'features/video/video-speed',
      'features/video/video-thumbnails',
      'features/video/video-trim',
      'features/video/webcam-recorder',
      // Etapa 9 — Text (50/50) complete
      'features/text/bold-text-generator',
      'features/text/bubble-text',
      'features/text/case-converter',
      'features/text/character-counter',
      'features/text/cursive-text-generator',
      'features/text/decrypt-text',
      'features/text/duplicate-word-finder',
      'features/text/encrypt-text',
      'features/text/extract-emails',
      'features/text/extract-hashtags',
      'features/text/extract-mentions',
      'features/text/extract-numbers',
      'features/text/extract-phone-numbers',
      'features/text/extract-urls',
      'features/text/fancy-text-generator',
      'features/text/fancy-to-plain-text',
      'features/text/find-replace',
      'features/text/html-to-markdown',
      'features/text/italic-text-generator',
      'features/text/line-counter',
      'features/text/line-numbers',
      'features/text/lorem-ipsum',
      'features/text/markdown-diff',
      'features/text/markdown-editor',
      'features/text/markdown-formatter',
      'features/text/markdown-link-extractor',
      'features/text/markdown-preview',
      'features/text/markdown-to-html',
      'features/text/markdown-toc',
      'features/text/paragraph-counter',
      'features/text/reading-time',
      'features/text/remove-duplicate-lines',
      'features/text/remove-empty-lines',
      'features/text/remove-extra-spaces',
      'features/text/repeated-phrase-finder',
      'features/text/reverse-lines',
      'features/text/sentence-counter',
      'features/text/shuffle-lines',
      'features/text/small-caps-text',
      'features/text/smart-quotes',
      'features/text/sort-lines',
      'features/text/strikethrough-text',
      'features/text/strip-html-tags',
      'features/text/text-analyzer',
      'features/text/text-cleaner',
      'features/text/text-diff',
      'features/text/text-redactor',
      'features/text/trim-whitespace',
      'features/text/upside-down-text',
      'features/text/word-counter',
    ];
    expect(bespokeDirs.length).toBe(329);

    for (const rel of bespokeDirs) {
      const dirPath = path.join(APP_ROOT, rel);
      const id = path.basename(rel);
      const files = walkTsFiles(dirPath);
      expect(files.length, `${rel} must have >= 4 TS files`).toBeGreaterThanOrEqual(4);

      expect(fs.existsSync(path.join(dirPath, `${id}.component.html`)), `${rel} missing .html`).toBe(true);
      expect(fs.existsSync(path.join(dirPath, `${id}.component.scss`)), `${rel} missing .scss`).toBe(true);
      expect(
        fs.existsSync(path.join(dirPath, `${id}.logic.ts`)) ||
          fs.existsSync(path.join(dirPath, `${id}.processor.ts`)),
        `${rel} missing .logic.ts/.processor.ts`,
      ).toBe(true);
      expect(fs.existsSync(path.join(dirPath, `${id}.spec.ts`)), `${rel} missing .spec.ts`).toBe(true);

      const compSrc = fs.readFileSync(path.join(dirPath, `${id}.component.ts`), 'utf8');
      expect(compSrc, `${rel} must use templateUrl`).toContain(`templateUrl: './${id}.component.html'`);
      expect(compSrc, `${rel} must use styleUrl`).toContain(`styleUrl: './${id}.component.scss'`);

      const readme = fs.readFileSync(path.join(dirPath, 'README.md'), 'utf8');
      expect(readme, `${rel} README must not be UNREVIEWED`).not.toContain('UNREVIEWED');

      for (const f of files) {
        const src = fs.readFileSync(f, 'utf8');
        expect(src).not.toMatch(/from\s+['"][^'"]*\/engines\//);
        expect(src).not.toMatch(/from\s+['"][^'"]*\/workspace\//);
      }
    }
  });
});
