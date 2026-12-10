export function buildSqlInserts(table: string, jsonRaw: string): { sql: string; error: string | null } {
  try {
    const parsed = JSON.parse(jsonRaw);
    const rows = Array.isArray(parsed) ? parsed : [parsed];
    if (!rows.length) return { sql: '', error: null };
    const cols = Object.keys(rows[0] as Record<string, unknown>);
    const esc = (v: unknown) => v === null || v === undefined ? 'NULL' : typeof v === 'number' || typeof v === 'boolean' ? String(v) : `'${String(v).replace(/'/g, "''")}'`;
    const sql = rows.map((r) => `INSERT INTO ${table} (${cols.join(', ')}) VALUES (${cols.map((c) => esc((r as Record<string, unknown>)[c])).join(', ')});`).join('\n');
    return { sql, error: null };
  } catch (e) { return { sql: '', error: e instanceof Error ? e.message : 'JSON inválido' }; }
}