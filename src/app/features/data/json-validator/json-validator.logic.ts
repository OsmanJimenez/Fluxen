export interface JsonValidationReport {
  readonly valid: boolean;
  readonly message: string;
  readonly line?: number;
  readonly column?: number;
  readonly keyCount?: number;
}

function countKeys(val: unknown): number {
  if (!val || typeof val !== 'object') return 0;
  if (Array.isArray(val)) return val.reduce((acc, v) => acc + countKeys(v), 0);
  return Object.entries(val as Record<string, unknown>).reduce((acc, [, v]) => acc + 1 + countKeys(v), 0);
}

export function validateJsonWithLocation(rawJson: string): JsonValidationReport {
  try {
    const parsed = JSON.parse(rawJson);
    return { valid: true, message: 'JSON sintácticamente válido (RFC 8259).', keyCount: countKeys(parsed) };
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Error de sintaxis JSON.';
    const posMatch = /position\s+(\d+)/i.exec(msg);
    let line: number | undefined;
    let column: number | undefined;
    if (posMatch) {
      const idx = Number(posMatch[1]);
      const prefix = rawJson.slice(0, idx);
      const lines = prefix.split('\n');
      line = lines.length;
      column = lines[lines.length - 1].length + 1;
    }
    return { valid: false, message: msg, line, column };
  }
}
