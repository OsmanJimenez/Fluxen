import { describe, expect, it } from 'vitest';
import { ToolRegistryService } from '../../core/registries/tool-registry.service';
import { indexToolsForSearch, rankIndexedTools } from './tool-search.service';

describe('ToolSearchService — Universal Discovery & Ranking', () => {
  const registry = new ToolRegistryService();
  const available = registry.getAvailableTools();
  const poolIds = new Set(available.map((t) => t.id));
  const index = indexToolsForSearch(available, (cat) => registry.getCategoryMeta(cat)?.label ?? cat);

  const search = (q: string, limit = 5) => rankIndexedTools(q, index, poolIds, { limit });

  it('ranks directional conversions accurately (jpg a png vs png a jpg)', () => {
    const jpgToPng = search('jpg a png', 5).map((r) => r.tool.id);
    const pngToJpg = search('png a jpg', 5).map((r) => r.tool.id);

    expect(jpgToPng.length).toBeGreaterThan(0);
    expect(pngToJpg.length).toBeGreaterThan(0);
    expect(jpgToPng[0]).not.toBe(pngToJpg[0]);
  });

  it('finds tools by Spanish action synonyms and English technical aliases', () => {
    expect(search('quitar fondo').some((r) => r.tool.id === 'remove-background')).toBe(true);
    expect(search('background remover').some((r) => r.tool.id === 'remove-background')).toBe(true);
    expect(search('comprimir imagen').some((r) => r.tool.id === 'image-compress')).toBe(true);
    expect(search('unir pdf').some((r) => r.tool.id === 'pdf-merge')).toBe(true);
    expect(search('codigo qr').some((r) => r.tool.id === 'qr-generator')).toBe(true);
    expect(search('qr wifi').some((r) => r.tool.id === 'wifi-qr')).toBe(true);
    expect(search('eliminar exif').some((r) => r.tool.id === 'exif-remover')).toBe(true);
    expect(search('formatear json').some((r) => r.tool.id === 'json-formatter')).toBe(true);
    expect(search('json formatter').some((r) => r.tool.id === 'json-formatter')).toBe(true);
    expect(search('contrasena').some((r) => r.tool.id === 'password-generator')).toBe(true);
  });

  it('returns empty results for nonsense queries instead of irrelevant filler', () => {
    expect(search('xyzqwkjhgfdsa12345').length).toBe(0);
  });
});
