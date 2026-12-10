export interface ViewerSlide {
  readonly id: string;
  readonly name: string;
  readonly size: number;
  readonly url: string;
}

export function clampViewerZoom(zoomPct: number): number {
  if (!Number.isFinite(zoomPct)) return 100;
  return Math.max(25, Math.min(400, Math.round(zoomPct)));
}

export function nextSlideIndex(current: number, total: number, delta: number): number {
  if (total <= 0) return 0;
  return (((current + delta) % total) + total) % total;
}

export function nextRotation(currentDeg: number, step = 90): number {
  return (((currentDeg + step) % 360) + 360) % 360;
}
