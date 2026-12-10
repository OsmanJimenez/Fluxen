export function convertPxRem(px: number, rootPx = 16) {
  const r = Math.max(1, rootPx);
  return { rem: px / r, pxFromRem: px * r, cssRem: `${Number((px / r).toFixed(4))}rem` };
}