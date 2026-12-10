export function buildSqlInClause(raw: string, quoteStrings: boolean): string {
  const items = raw.split(/[\r\n,;]+/).map((s) => s.trim()).filter(Boolean);
  const formatted = items.map((v) => quoteStrings ? `'${v.replace(/'/g, "''")}'` : v);
  return `IN (${formatted.join(', ')})`;
}