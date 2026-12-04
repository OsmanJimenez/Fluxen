import { describe, expect, it } from 'vitest';
import { EngineRegistryService } from './engine-registry.service';
import { FormatRegistryService } from './format-registry.service';
import { ToolRegistryService } from './tool-registry.service';

describe('Core Registries', () => {
  const formatRegistry = new FormatRegistryService();
  const toolRegistry = new ToolRegistryService();
  const engineRegistry = new EngineRegistryService();

  it('exposes all 24 Phase 1 available tools', () => {
    expect(toolRegistry.getAvailableTools().length).toBe(24);
  });

  it('searches tools by Spanish synonyms, extensions, and operations', () => {
    expect(toolRegistry.search('Word a PDF').some((t) => t.id === 'word-to-pdf')).toBe(true);
    expect(toolRegistry.search('JPG WebP').some((t) => t.id === 'image-to-webp')).toBe(true);
    expect(toolRegistry.search('sha-256').some((t) => t.id === 'hash-sha256')).toBe(true);
    expect(toolRegistry.search('extraer audio').some((t) => t.id === 'video-extract-audio')).toBe(true);
  });

  it('matches compatible tools for detected file formats', () => {
    const pdfTools = toolRegistry.findCompatibleToolsForFormats(['pdf']);
    const ids = pdfTools.map((t) => t.id);
    expect(ids).toContain('pdf-merge');
    expect(ids).toContain('pdf-split');
    expect(ids).toContain('pdf-to-images');
    expect(ids).toContain('zip-create');
    expect(ids).not.toContain('png-to-jpg');
  });

  it('maintains verified conversion graph and non-COOP engines', () => {
    expect(formatRegistry.canConvertDirect('png', 'webp')?.toolId).toBe('image-to-webp');
    expect(formatRegistry.canConvertDirect('docx', 'pdf')?.fidelity).toBe('structural');
    expect(formatRegistry.canConvertDirect('pdf', 'mp4')).toBeUndefined();

    for (const desc of engineRegistry.descriptors) {
      expect(desc.requiresCrossOriginIsolation).toBe(false);
      expect(desc.offlineCapable).toBe(true);
    }
  });
});

