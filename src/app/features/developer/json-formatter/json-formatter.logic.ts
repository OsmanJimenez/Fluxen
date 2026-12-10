export type JsonIndentMode = '2' | '4' | 'tab' | 'minify';

export interface JsonFormatOptions {
  readonly indent: JsonIndentMode;
  readonly sortKeys: boolean;
}

export interface JsonFormatResult {
  readonly valid: boolean;
  readonly output: string;
  readonly error?: string;
  readonly keyCount: number;
  readonly depth: number;
  readonly byteLength: number;
}

function sortKeysDeep(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(sortKeysDeep);
  if (value !== null && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const k of Object.keys(value as Record<string, unknown>).sort()) {
      out[k] = sortKeysDeep((value as Record<string, unknown>)[k]);
    }
    return out;
  }
  return value;
}

function measureStructure(value: unknown): { keys: number; depth: number } {
  if (Array.isArray(value)) {
    let keys = 0;
    let maxD = 1;
    for (const item of value) {
      const m = measureStructure(item);
      keys += m.keys;
      maxD = Math.max(maxD, 1 + m.depth);
    }
    return { keys, depth: maxD };
  }
  if (value !== null && typeof value === 'object') {
    const entries = Object.entries(value as Record<string, unknown>);
    let keys = entries.length;
    let maxD = 1;
    for (const [, v] of entries) {
      const m = measureStructure(v);
      keys += m.keys;
      maxD = Math.max(maxD, 1 + m.depth);
    }
    return { keys, depth: maxD };
  }
  return { keys: 0, depth: 0 };
}

export function processJson(raw: string, options: JsonFormatOptions): JsonFormatResult {
  if (!raw.trim()) {
    return { valid: true, output: '', keyCount: 0, depth: 0, byteLength: 0 };
  }
  try {
    const parsed = JSON.parse(raw);
    const normalized = options.sortKeys ? sortKeysDeep(parsed) : parsed;
    const space =
      options.indent === 'minify' ? undefined : options.indent === 'tab' ? '\t' : Number(options.indent);
    const output = JSON.stringify(normalized, null, space);
    const metrics = measureStructure(normalized);
    return {
      valid: true,
      output,
      keyCount: metrics.keys,
      depth: metrics.depth,
      byteLength: new TextEncoder().encode(output).length,
    };
  } catch (err) {
    return {
      valid: false,
      output: '',
      error: err instanceof Error ? err.message : 'JSON inválido.',
      keyCount: 0,
      depth: 0,
      byteLength: 0,
    };
  }
}
