import { describe, expect, it } from 'vitest';
import { buildGradientCss, buildGradientValue } from './gradient-generator.logic';

describe('gradient-generator.logic', () => {
  it('builds linear, radial, and conic CSS gradients with sorted stops', () => {
    const stops = [
      { id: '2', color: '#000000', position: 100 },
      { id: '1', color: '#ffffff', position: 0 },
    ];
    expect(buildGradientValue({ kind: 'linear', angleDeg: 90, stops })).toBe(
      'linear-gradient(90deg, #ffffff 0%, #000000 100%)',
    );
    expect(buildGradientValue({ kind: 'radial', angleDeg: 90, stops })).toBe(
      'radial-gradient(circle at center, #ffffff 0%, #000000 100%)',
    );
    expect(buildGradientValue({ kind: 'conic', angleDeg: 45, stops })).toBe(
      'conic-gradient(from 45deg at center, #ffffff 0%, #000000 100%)',
    );
  });

  it('normalizes negative angles and rejects fewer than 2 stops', () => {
    const css = buildGradientCss({
      kind: 'linear',
      angleDeg: -45,
      stops: [
        { id: '1', color: '#ff0000', position: 0 },
        { id: '2', color: '#0000ff', position: 100 },
      ],
    });
    expect(css).toBe('background: linear-gradient(315deg, #ff0000 0%, #0000ff 100%);');

    expect(() =>
      buildGradientValue({
        kind: 'linear',
        angleDeg: 0,
        stops: [{ id: '1', color: '#fff', position: 0 }],
      }),
    ).toThrow();
  });
});
