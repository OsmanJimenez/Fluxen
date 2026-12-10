export function buildCssClamp(minPx: number, maxPx: number, minVw: number, maxVw: number, rootPx = 16): string {
  const slope = (maxPx - minPx) / Math.max(1, maxVw - minVw);
  const interceptRem = (minPx - slope * minVw) / rootPx;
  const slopeVw = slope * 100;
  return `clamp(${(minPx / rootPx).toFixed(4)}rem, ${interceptRem.toFixed(4)}rem + ${slopeVw.toFixed(4)}vw, ${(maxPx / rootPx).toFixed(4)}rem)`;
}