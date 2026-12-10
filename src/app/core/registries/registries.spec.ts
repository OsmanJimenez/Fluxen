import { describe, expect, it } from 'vitest';
import { EngineRegistryService } from './engine-registry.service';
import { FormatRegistryService } from './format-registry.service';
import { ToolRegistryService } from './tool-registry.service';

describe('Core Registries (Phase 2)', () => {
  const formatRegistry = new FormatRegistryService();
  const toolRegistry = new ToolRegistryService();
  const engineRegistry = new EngineRegistryService();

  it('exposes universal catalog (530+ available tools) preserving 22 base tools and 5 shortcuts', () => {
    expect(toolRegistry.baseTools.length).toBe(22);
    expect(toolRegistry.getAvailableTools().length).toBeGreaterThanOrEqual(530);
    expect(toolRegistry.shortcuts.length).toBe(5);
    expect(toolRegistry.getTool('png-to-jpg')?.id).toBe('image-convert');
    expect(toolRegistry.getTool('jpg-to-png')?.id).toBe('image-convert');
    expect(toolRegistry.getTool('image-to-webp')?.id).toBe('image-convert');
    expect(toolRegistry.getShortcut('png-to-jpg')?.presetParams['targetFormat']).toBe('jpg');
    expect(toolRegistry.getOrbitCapabilities().totalTools).toBeGreaterThanOrEqual(530);
  });

  it('searches tools and conversion shortcuts by Spanish synonyms', () => {
    expect(toolRegistry.search('Word a PDF').some((t) => t.id === 'word-to-pdf')).toBe(true);
    expect(toolRegistry.search('JPG WebP').some((t) => t.id === 'image-convert')).toBe(true);
    expect(toolRegistry.searchShortcuts('PNG a JPG').some((s) => s.id === 'png-to-jpg')).toBe(true);
    expect(toolRegistry.search('sha-256').some((t) => t.id === 'hash-sha256')).toBe(true);
    expect(toolRegistry.search('extraer audio').some((t) => t.id === 'video-extract-audio')).toBe(true);
  });

  it('matches compatible continuation tools while excluding the current tool', () => {
    const pdfTools = toolRegistry.findCompatibleToolsForFormats(['pdf'], 'word-to-pdf');
    const ids = pdfTools.map((t) => t.id);
    expect(ids).toContain('pdf-merge');
    expect(ids).toContain('pdf-split');
    expect(ids).toContain('pdf-to-images');
    expect(ids).toContain('zip-create');
    expect(ids).not.toContain('word-to-pdf');
    expect(ids).not.toContain('image-convert');
  });

  it('maintains verified conversion graph and non-COOP engines', () => {
    expect(formatRegistry.canConvertDirect('png', 'webp')?.fidelity).toBe('lossy');
    expect(formatRegistry.canConvertDirect('docx', 'pdf')?.fidelity).toBe('structural');
    expect(formatRegistry.canConvertDirect('pdf', 'mp4')).toBeUndefined();

    for (const desc of engineRegistry.descriptors) {
      expect(desc.requiresCrossOriginIsolation).toBe(false);
      expect(desc.offlineCapable).toBe(true);
    }
  });
});
