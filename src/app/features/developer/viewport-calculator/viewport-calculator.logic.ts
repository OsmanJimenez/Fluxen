export function computeViewportUnits(px: number, vwWidth: number, vhHeight: number) {
  const vw = vwWidth > 0 ? (px / vwWidth) * 100 : 0;
  const vh = vhHeight > 0 ? (px / vhHeight) * 100 : 0;
  const vmin = Math.min(vwWidth, vhHeight) > 0 ? (px / Math.min(vwWidth, vhHeight)) * 100 : 0;
  const vmax = Math.max(vwWidth, vhHeight) > 0 ? (px / Math.max(vwWidth, vhHeight)) * 100 : 0;
  return { vw, vh, vmin, vmax };
}