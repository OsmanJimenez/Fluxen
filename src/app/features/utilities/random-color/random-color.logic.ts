import { secureRandomInt } from '../../../infrastructure/security/csprng';
export interface RandomColorEntry { hex: string; rgb: string; hsl: string; }
export function generateRandomColors(count: number): RandomColorEntry[] {
  const n = Math.max(1, Math.min(24, Math.floor(count)));
  return Array.from({ length: n }, () => {
    const r = secureRandomInt(0, 255); const g = secureRandomInt(0, 255); const b = secureRandomInt(0, 255);
    const hex = '#' + [r, g, b].map((x) => x.toString(16).padStart(2, '0')).join('').toUpperCase();
    const rn = r / 255, gn = g / 255, bn = b / 255;
    const max = Math.max(rn, gn, bn), min = Math.min(rn, gn, bn);
    const l = (max + min) / 2;
    let h = 0, s = 0;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      h = max === rn ? ((gn - bn) / d + (gn < bn ? 6 : 0)) : max === gn ? ((bn - rn) / d + 2) : ((rn - gn) / d + 4);
      h *= 60;
    }
    return { hex, rgb: `rgb(${r}, ${g}, ${b})`, hsl: `hsl(${Math.round(h)}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%)` };
  });
}