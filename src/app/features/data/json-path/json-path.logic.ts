function collectRecursive(node: unknown, key: string, acc: unknown[]): void {
  if (!node || typeof node !== 'object') return;
  if (Array.isArray(node)) {
    for (const item of node) collectRecursive(item, key, acc);
    return;
  }
  const rec = node as Record<string, unknown>;
  if (key in rec) acc.push(rec[key]);
  for (const v of Object.values(rec)) collectRecursive(v, key, acc);
}

export function evaluateJsonPath(rawJson: string, expr: string): unknown[] {
  const root = JSON.parse(rawJson);
  const clean = expr.trim();
  if (!clean || clean === '$') return [root];
  if (!clean.startsWith('$')) throw new Error('La expresión JSONPath debe comenzar con "$".');

  const body = clean.slice(1);
  // Handle simple recursive descent "$..prop"
  if (body.startsWith('..')) {
    const prop = body.slice(2).trim();
    const out: unknown[] = [];
    collectRecursive(root, prop, out);
    return out;
  }

  const tokens = body.match(/\.[^.\[]+|\[\*\]|\[\d+\]/g) ?? [];
  let current: unknown[] = [root];

  for (const tok of tokens) {
    const next: unknown[] = [];
    if (tok === '[*]') {
      for (const item of current) {
        if (Array.isArray(item)) next.push(...item);
        else if (item && typeof item === 'object') next.push(...Object.values(item as Record<string, unknown>));
      }
    } else if (/^\[\d+\]$/.test(tok)) {
      const idx = Number(tok.slice(1, -1));
      for (const item of current) {
        if (Array.isArray(item) && idx < item.length) next.push(item[idx]);
      }
    } else if (tok.startsWith('.')) {
      const prop = tok.slice(1);
      for (const item of current) {
        if (item && typeof item === 'object' && !Array.isArray(item) && prop in (item as Record<string, unknown>)) {
          next.push((item as Record<string, unknown>)[prop]);
        }
      }
    }
    current = next;
  }
  return current;
}
