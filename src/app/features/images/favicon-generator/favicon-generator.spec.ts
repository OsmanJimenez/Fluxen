import { describe, expect, it } from 'vitest';
import {
  FAVICON_TARGETS,
  buildFaviconHtmlTags,
  buildWebManifestJson,
} from './favicon-generator.logic';

describe('favicon-generator.logic', () => {
  it('generates standard HTML link tags and valid site.webmanifest JSON', () => {
    const html = buildFaviconHtmlTags('#2563eb');
    expect(html).toContain('favicon.ico');
    expect(html).toContain('apple-touch-icon.png');
    expect(html).toContain('#2563eb');

    const manifest = JSON.parse(buildWebManifestJson('Fluxen', '#2563eb', '#ffffff'));
    expect(manifest.name).toBe('Fluxen');
    expect(manifest.icons).toHaveLength(2);
    expect(FAVICON_TARGETS.length).toBe(6);
  });
});
