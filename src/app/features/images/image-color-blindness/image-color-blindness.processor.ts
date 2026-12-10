export type ColorBlindnessMode = 'protanopia' | 'deuteranopia' | 'tritanopia' | 'achromatopsia';
export function applyColorBlindness(src: Uint8ClampedArray, _w: number, _h: number, mode: ColorBlindnessMode): Uint8ClampedArray {
  const out = new Uint8ClampedArray(src);
  const clamp = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
  for (let i = 0; i < out.length; i += 4) {
    const r = out[i], g = out[i + 1], b = out[i + 2];
    if (mode === 'protanopia') {
      out[i] = clamp(0.567 * r + 0.433 * g); out[i + 1] = clamp(0.558 * r + 0.442 * g); out[i + 2] = clamp(0.242 * g + 0.758 * b);
    } else if (mode === 'tritanopia') {
      out[i] = clamp(0.95 * r + 0.05 * g); out[i + 1] = clamp(0.433 * g + 0.567 * b); out[i + 2] = clamp(0.475 * g + 0.525 * b);
    } else if (mode === 'achromatopsia') {
      const y = clamp(0.299 * r + 0.587 * g + 0.114 * b); out[i] = out[i + 1] = out[i + 2] = y;
    } else {
      out[i] = clamp(0.625 * r + 0.375 * g); out[i + 1] = clamp(0.7 * r + 0.3 * g); out[i + 2] = clamp(0.3 * g + 0.7 * b);
    }
  }
  return out;
}
