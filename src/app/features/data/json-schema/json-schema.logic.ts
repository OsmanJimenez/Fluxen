function inferNode(val: unknown): Record<string, unknown> {
  if (val === null) return { type: 'null' };
  if (Array.isArray(val)) {
    return { type: 'array', items: val.length > 0 ? inferNode(val[0]) : {} };
  }
  if (typeof val === 'object') {
    const props: Record<string, unknown> = {};
    const keys = Object.keys(val as Record<string, unknown>);
    for (const k of keys) props[k] = inferNode((val as Record<string, unknown>)[k]);
    return { type: 'object', properties: props, required: keys };
  }
  if (typeof val === 'number') return { type: Number.isInteger(val) ? 'integer' : 'number' };
  return { type: typeof val };
}

export function generateJsonSchemaFromSample(rawJson: string): string {
  const parsed = JSON.parse(rawJson);
  const schema = {
    $schema: 'https://json-schema.org/draft/2020-12/schema',
    ...inferNode(parsed),
  };
  return JSON.stringify(schema, null, 2);
}
