import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { FEATURE_MANIFESTS } from '../catalog/feature-manifests';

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

describe('Architectural Boundaries & Vertical Slice Integrity', () => {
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

  it('enforces migrated vertical slices never import monolithic engines or ToolWorkspaceComponent', () => {
    const sliceDomains = ['images', 'developer', 'utilities'];
    const sliceFiles = sliceDomains.flatMap((d) =>
      walkTsFiles(path.join(APP_ROOT, 'features', d))
    );
    expect(sliceFiles.length).toBeGreaterThanOrEqual(12);

    for (const file of sliceFiles) {
      const src = fs.readFileSync(file, 'utf8');
      expect(src).not.toMatch(/from\s+['"][^'"]*\/engines\//);
      expect(src).not.toMatch(/from\s+['"][^'"]*\/workspace\//);
    }
  });

  it('registers unique manifests with definition, component, and spec files for every migrated slice', () => {
    const ids = FEATURE_MANIFESTS.map((m) => m.id);
    const routes = FEATURE_MANIFESTS.map((m) => m.route);
    expect(new Set(ids).size).toBe(ids.length);
    expect(new Set(routes).size).toBe(routes.length);

    for (const m of FEATURE_MANIFESTS) {
      const featureDir = path.join(APP_ROOT, 'features', m.category, m.id);
      expect(fs.existsSync(path.join(featureDir, `${m.id}.definition.ts`))).toBe(true);
      expect(fs.existsSync(path.join(featureDir, `${m.id}.component.ts`))).toBe(true);
      expect(fs.existsSync(path.join(featureDir, `${m.id}.spec.ts`))).toBe(true);
    }
  });
});
