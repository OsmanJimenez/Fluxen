import { parseCsvTable } from '../../../infrastructure/data/csv-helpers';

export type CsvChartType = 'bar' | 'line';

export interface CsvChartPoint {
  readonly label: string;
  readonly value: number;
}

export function extractChartSeries(rawCsv: string, labelColIdx: number, valueColIdx: number): CsvChartPoint[] {
  const table = parseCsvTable(rawCsv);
  return table.rows
    .map((r, i) => ({
      label: (r[labelColIdx] ?? `#${i + 1}`).trim(),
      value: Number(r[valueColIdx]),
    }))
    .filter((p) => Number.isFinite(p.value));
}

export function buildChartSvg(points: readonly CsvChartPoint[], type: CsvChartType): string {
  const w = 640;
  const h = 280;
  const padL = 48;
  const padB = 36;
  const padT = 20;
  const padR = 20;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  if (points.length === 0) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"><text x="20" y="40" fill="#64748b">Sin datos numéricos en la columna seleccionada</text></svg>`;
  }
  const maxVal = Math.max(1, ...points.map((p) => p.value));
  const step = plotW / points.length;

  let shapes = '';
  if (type === 'bar') {
    const barW = Math.max(8, step * 0.65);
    shapes = points
      .map((p, i) => {
        const bh = Math.max(2, (p.value / maxVal) * plotH);
        const x = padL + i * step + (step - barW) / 2;
        const y = padT + (plotH - bh);
        const lbl = p.label.replace(/[<>&]/g, '').slice(0, 10);
        return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${bh.toFixed(1)}" rx="4" fill="#2563eb" /><text x="${(x + barW / 2).toFixed(1)}" y="${h - 12}" text-anchor="middle" font-size="11" fill="#64748b">${lbl}</text>`;
      })
      .join('');
  } else {
    const coords = points.map((p, i) => {
      const x = padL + i * step + step / 2;
      const y = padT + (plotH - (p.value / maxVal) * plotH);
      return { x, y, lbl: p.label.replace(/[<>&]/g, '').slice(0, 10) };
    });
    const poly = coords.map((c) => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(' ');
    const dots = coords
      .map((c) => `<circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="4" fill="#2563eb" /><text x="${c.x.toFixed(1)}" y="${h - 12}" text-anchor="middle" font-size="11" fill="#64748b">${c.lbl}</text>`)
      .join('');
    shapes = `<polyline fill="none" stroke="#2563eb" stroke-width="2.5" points="${poly}" />${dots}`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><line x1="${padL}" y1="${padT + plotH}" x2="${w - padR}" y2="${padT + plotH}" stroke="#94a3b8" /> ${shapes}</svg>`;
}
