const CLAUSES = ['SELECT','FROM','WHERE','INNER JOIN','LEFT JOIN','RIGHT JOIN','FULL JOIN','JOIN','GROUP BY','HAVING','ORDER BY','LIMIT','OFFSET','INSERT INTO','VALUES','UPDATE','SET','DELETE FROM','AND','OR'];
export function formatSql(sql: string): string {
  let out = sql.replace(/\s+/g, ' ').trim();
  for (const kw of CLAUSES) {
    const rx = new RegExp('\\b' + kw.replace(/ /g, '\\s+') + '\\b', 'gi');
    out = out.replace(rx, '\n' + kw);
  }
  return out.replace(/^\n+/, '').replace(/\n(AND|OR)\b/g, '\n  $1').trim();
}