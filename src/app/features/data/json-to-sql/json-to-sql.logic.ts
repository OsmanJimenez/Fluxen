function toSqlVal(v: unknown): string {
  if (v === null || v === undefined) return 'NULL';
  if (typeof v === 'number') return Number.isFinite(v) ? String(v) : 'NULL';
  if (typeof v === 'boolean') return v ? 'TRUE' : 'FALSE';
  const str = typeof v === 'object' ? JSON.stringify(v) : String(v);
  return `'${str.replace(/'/g, "''")}'`;
}

export function convertJsonToSqlInserts(rawJson: string, tableName = 'records'): string {
  const parsed = JSON.parse(rawJson);
  const arr = Array.isArray(parsed) ? parsed : [parsed];
  const safeTable = tableName.replace(/[^a-zA-Z0-9_]/g, '_') || 'records';
  const keys = Array.from(
    new Set(arr.flatMap((it) => (it && typeof it === 'object' && !Array.isArray(it) ? Object.keys(it as Record<string, unknown>) : []))),
  );
  if (keys.length === 0) throw new Error('Proporciona un arreglo de objetos JSON.');
  const safeCols = keys.map((k) => k.replace(/[^a-zA-Z0-9_]/g, '_'));
  return arr
    .map((it) => {
      const rec = (it && typeof it === 'object' ? it : {}) as Record<string, unknown>;
      const vals = keys.map((k) => toSqlVal(rec[k]));
      return `INSERT INTO ${safeTable} (${safeCols.join(', ')}) VALUES (${vals.join(', ')});`;
    })
    .join('\n');
}
