import { describe, expect, it } from 'vitest';
import { generateJsonSchemaFromSample } from './json-schema.logic';

describe('json-schema logic', () => {
  it('infers Draft 2020-12 JSON Schema with integer, string, array, and required fields', () => {
    const schema = JSON.parse(generateJsonSchemaFromSample('{"id":1,"name":"A","tags":["x"]}'));
    expect(schema.type).toBe('object');
    expect(schema.properties.id.type).toBe('integer');
    expect(schema.properties.tags.items.type).toBe('string');
    expect(schema.required).toEqual(['id', 'name', 'tags']);
  });
});
