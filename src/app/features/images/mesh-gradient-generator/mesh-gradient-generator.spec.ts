import { describe, expect, it } from 'vitest';
import {
  DEFAULT_MESH_NODES,
  buildMeshCssCode,
} from './mesh-gradient-generator.logic';

describe('mesh-gradient-generator.logic', () => {
  it('generates multi-layer radial-gradient CSS mesh code with base color', () => {
    const css = buildMeshCssCode({ baseColor: '#0f172a', nodes: DEFAULT_MESH_NODES });
    expect(css).toContain('radial-gradient(circle at 18% 22%, #38bdf8');
    expect(css).toContain('#0f172a;');
  });
});
