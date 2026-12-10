import { describe, expect, it } from 'vitest';
import { formatYamlAndJson } from './yaml-formatter.logic';
describe('yaml-formatter logic', () => {
  it('normalizes YAML key-value pairs and outputs JSON', () => {
    const r = formatYamlAndJson('app: Fluxen\nport: 4200\nprod: true');
    expect(r.error).toBeNull();
    expect(JSON.parse(r.json)).toEqual({ app: 'Fluxen', port: 4200, prod: true });
  });
});