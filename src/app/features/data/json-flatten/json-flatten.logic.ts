export function flattenJsonObject(rawJson: string, delimiter = '.'): string {
  const parsed = JSON.parse(rawJson);
  const out: Record<string, unknown> = {};

  function walk(val: unknown, prefix: string): void {
    if (val !== null && typeof val === 'object') {
      if (Array.isArray(val)) {
        if (val.length === 0 && prefix) { out[prefix] = []; return; }
        val.forEach((item, idx) => walk(item, prefix ? `${prefix}${delimiter}${idx}` : String(idx)));
        return;
      }
      const entries = Object.entries(val as Record<string, unknown>);
      if (entries.length === 0 && prefix) { out[prefix] = {}; return; }
      for (const [k, v] of entries) {
        walk(v, prefix ? `${prefix}${delimiter}${k}` : k);
      }
      return;
    }
    out[prefix || '$'] = val;
  }

  walk(parsed, '');
  return JSON.stringify(out, null, 2);
}
