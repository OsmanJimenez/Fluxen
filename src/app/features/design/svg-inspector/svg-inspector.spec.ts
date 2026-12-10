import { describe, expect, it } from 'vitest';
import { SAMPLE_INSPECT_SVG, inspectSvg } from './svg-inspector.logic';

describe('svg-inspector.logic', () => {
  it('inspects viewBox, element counts, colors, and marks clean SVG as safe', () => {
    const report = inspectSvg(SAMPLE_INSPECT_SVG);
    expect(report.viewBox).toBe('0 0 160 120');
    expect(report.totalElements).toBe(5);
    expect(report.colors).toContain('#38bdf8');
    expect(report.safetyStatus).toBe('safe');
    expect(report.findings).toHaveLength(0);
  });

  it('flags script tags, inline event handlers, and javascript URIs as danger', () => {
    const malicious = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10" onload="alert(1)"><script>alert(1)</script><a href="javascript:alert(2)"><rect width="10" height="10"/></a></svg>`;
    const report = inspectSvg(malicious);
    expect(report.safetyStatus).toBe('danger');
    const rules = report.findings.map((f) => f.rule);
    expect(rules).toContain('script-tag');
    expect(rules).toContain('inline-event-handler');
    expect(rules).toContain('javascript-uri');
  });

  it('flags missing viewBox and external href as warnings', () => {
    const external = `<svg xmlns="http://www.w3.org/2000/svg"><image href="https://example.com/pixel.png"/></svg>`;
    const report = inspectSvg(external);
    expect(report.safetyStatus).toBe('warning');
    const rules = report.findings.map((f) => f.rule);
    expect(rules).toContain('missing-viewbox');
    expect(rules).toContain('external-reference');
  });
});
