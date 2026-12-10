import { describe, expect, it } from 'vitest';
import { buildChartSvg, extractChartSeries } from './csv-chart.logic';

describe('csv-chart logic', () => {
  it('extracts numeric series and renders valid SVG bar and line charts', () => {
    const pts = extractChartSeries('m,v\nA,10\nB,25', 0, 1);
    expect(pts).toEqual([{ label: 'A', value: 10 }, { label: 'B', value: 25 }]);
    expect(buildChartSvg(pts, 'bar')).toContain('<rect');
    expect(buildChartSvg(pts, 'line')).toContain('<polyline');
  });
});
