import { describe, expect, it } from 'vitest';
import { jsonToYamlString, yamlToJsonString } from './yaml-json.logic';

describe('yaml-json logic', () => {
  it('converts YAML to JSON and JSON back to YAML', () => {
    const json = JSON.parse(yamlToJsonString('app: Fluxen\ncount: 3\nitems:\n  - a\n  - b'));
    expect(json).toEqual({ app: 'Fluxen', count: 3, items: ['a', 'b'] });
    const yaml = jsonToYamlString(json);
    expect(yaml).toContain('app: Fluxen');
    expect(yaml).toContain('- a');
  });
});
