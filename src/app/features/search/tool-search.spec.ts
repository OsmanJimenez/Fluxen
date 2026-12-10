import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { ToolSearchService } from './tool-search.service';

describe('ToolSearchService — Universal Discovery & Ranking', () => {
  const getService = () => {
    TestBed.configureTestingModule({});
    return TestBed.inject(ToolSearchService);
  };

  it('ranks directional conversions accurately (jpg a png vs png a jpg)', () => {
    const svc = getService();
    const jpgToPng = svc.search('jpg a png', { limit: 5 }).map((r) => r.tool.id);
    const pngToJpg = svc.search('png a jpg', { limit: 5 }).map((r) => r.tool.id);

    expect(jpgToPng.length).toBeGreaterThan(0);
    expect(pngToJpg.length).toBeGreaterThan(0);
    expect(jpgToPng[0]).not.toBe(pngToJpg[0]);
  });

  it('finds tools by Spanish action synonyms and English technical aliases', () => {
    const svc = getService();
    expect(svc.search('quitar fondo', { limit: 5 }).some((r) => r.tool.id === 'remove-background')).toBe(true);
    expect(svc.search('background remover', { limit: 5 }).some((r) => r.tool.id === 'remove-background')).toBe(true);
    expect(svc.search('comprimir imagen', { limit: 5 }).some((r) => r.tool.id === 'image-compress')).toBe(true);
    expect(svc.search('unir pdf', { limit: 5 }).some((r) => r.tool.id === 'pdf-merge')).toBe(true);
    expect(svc.search('codigo qr', { limit: 5 }).some((r) => r.tool.id === 'qr-generator')).toBe(true);
    expect(svc.search('qr wifi', { limit: 5 }).some((r) => r.tool.id === 'wifi-qr')).toBe(true);
    expect(svc.search('eliminar exif', { limit: 5 }).some((r) => r.tool.id === 'exif-remover')).toBe(true);
    expect(svc.search('formatear json', { limit: 5 }).some((r) => r.tool.id === 'json-formatter')).toBe(true);
    expect(svc.search('json formatter', { limit: 5 }).some((r) => r.tool.id === 'json-formatter')).toBe(true);
    expect(svc.search('contrasena', { limit: 5 }).some((r) => r.tool.id === 'password-generator')).toBe(true);
  });

  it('returns empty results for nonsense queries instead of irrelevant filler', () => {
    const svc = getService();
    expect(svc.search('xyzqwkjhgfdsa12345').length).toBe(0);
  });
});
