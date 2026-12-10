import { parseCsvTable, unparseCsvTable } from '../../../infrastructure/data/csv-helpers';

export function sortAndFilterCsv(
  rawCsv: string,
  sortColIdx: number,
  direction: 'asc' | 'desc',
  filterQuery: string,
): { output: string; matchedRows: number } {
  const table = parseCsvTable(rawCsv);
  if (table.headers.length === 0) return { output: '', matchedRows: 0 };
  const q = filterQuery.trim().toLowerCase();
  let rows = table.rows.filter((r) => (!q ? true : r.some((c) => c.toLowerCase().includes(q))));

  rows = [...rows].sort((a, b) => {
    const va = (a[sortColIdx] ?? '').trim();
    const vb = (b[sortColIdx] ?? '').trim();
    const na = Number(va);
    const nb = Number(vb);
    const cmp = Number.isFinite(na) && Number.isFinite(nb) && va !== '' && vb !== ''
      ? na - nb
      : va.localeCompare(vb, undefined, { numeric: true });
    return direction === 'asc' ? cmp : -cmp;
  });

  return { output: unparseCsvTable(table.headers, rows), matchedRows: rows.length };
}
