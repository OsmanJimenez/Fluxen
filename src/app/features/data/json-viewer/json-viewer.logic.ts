export interface JsonTreeRow {
  readonly path: string;
  readonly depth: number;
  readonly key: string;
  readonly type: string;
  readonly preview: string;
}

export function buildJsonTreeRows(rawJson: string): JsonTreeRow[] {
  const parsed = JSON.parse(rawJson);
  const rows: JsonTreeRow[] = [];

  function walk(val: unknown, key: string, path: string, depth: number): void {
    if (val === null) {
      rows.push({ path, depth, key, type: 'null', preview: 'null' });
    } else if (Array.isArray(val)) {
      rows.push({ path, depth, key, type: `array[${val.length}]`, preview: `[${val.length} elementos]` });
      val.forEach((item, i) => walk(item, `[${i}]`, `${path}[${i}]`, depth + 1));
    } else if (typeof val === 'object') {
      const entries = Object.entries(val as Record<string, unknown>);
      rows.push({ path, depth, key, type: `object{${entries.length}}`, preview: `{${entries.length} claves}` });
      for (const [k, v] of entries) walk(v, k, `${path}.${k}`, depth + 1);
    } else {
      rows.push({ path, depth, key, type: typeof val, preview: JSON.stringify(val) });
    }
  }

  walk(parsed, '$', '$', 0);
  return rows;
}
