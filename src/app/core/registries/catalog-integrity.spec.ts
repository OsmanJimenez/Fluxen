import { describe, expect, it } from 'vitest';
import { EngineRegistryService } from './engine-registry.service';
import { ToolRegistryService } from './tool-registry.service';

describe('Catalog Integrity Gate (Section 12)', () => {
  const tools = new ToolRegistryService();
  const engines = new EngineRegistryService();

  it('has unique tool IDs and valid registered engines for every tool', () => {
    const ids = tools.tools.map((t) => t.id);
    expect(new Set(ids).size).toBe(ids.length);

    const engineIds = new Set(engines.descriptors.map((d) => d.id));
    for (const tool of tools.tools) {
      expect(engineIds.has(tool.engineId)).toBe(true);
    }
  });

  it('keeps blocked tools excluded from available catalog and requires explicit limitation text', () => {
    const blocked = tools.tools.filter((t) => t.availability === 'blocked');
    const availableIds = new Set(tools.getAvailableTools().map((t) => t.id));
    expect(blocked.length).toBeGreaterThan(0);

    for (const tool of blocked) {
      expect(availableIds.has(tool.id)).toBe(false);
      expect(tool.limitations.length).toBeGreaterThan(0);
    }
  });
});
