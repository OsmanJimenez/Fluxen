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
    }
  });

  it('enforces bespoke vertical slices never import monolithic engines or ToolWorkspaceComponent', () => {
    const bespokeDirs = [
      'features/images/image-crop',
      'features/images/image-rotate',
      'features/utilities/percentage-calculator',
      'features/data/json-formatter',
    ];
    for (const rel of bespokeDirs) {
      const files = walkTsFiles(path.join(APP_ROOT, rel));
      expect(files.length).toBeGreaterThanOrEqual(4);
      for (const f of files) {
        const src = fs.readFileSync(f, 'utf8');
        expect(src).not.toMatch(/from\s+['"][^'"]*\/engines\//);
        expect(src).not.toMatch(/from\s+['"][^'"]*\/workspace\//);
      }
    }
  });
});
