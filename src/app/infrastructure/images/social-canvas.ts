import { canvasToBlob, CanvasOutputFormat, DecodedImageHandle } from './canvas-io';

export type SocialFitMode = 'cover' | 'contain' | 'blur-fill';

export interface SocialSafeAreaRect {
  readonly label: string;
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
  readonly color?: string;
}

export interface SocialSafeAreaCircle {
  readonly label: string;
  readonly cx: number;
  readonly cy: number;
  readonly radius: number;
  readonly color?: string;
}

export interface SocialCanvasPreset {
  readonly id: string;
  readonly label: string;
  readonly width: number;
  readonly height: number;
  readonly circularMask?: boolean;
  readonly defaultHeadline?: string;
  readonly defaultSubtitle?: string;
  readonly defaultBgStart?: string;
  readonly defaultBgEnd?: string;
  readonly safeRects?: readonly SocialSafeAreaRect[];
  readonly safeCircles?: readonly SocialSafeAreaCircle[];
}

export interface SocialCanvasRenderState {
  readonly preset: SocialCanvasPreset;
  readonly fitMode: SocialFitMode;
  readonly zoom: number;
  readonly panX: number;
  readonly panY: number;
  readonly bgStart: string;
  readonly bgEnd: string;
  readonly headline: string;
  readonly subtitle: string;
  readonly textColor: string;
  readonly ringColor?: string;
  readonly ringWidth?: number;
  readonly showGuides: boolean;
}

export function computeImageDrawRect(
  imgWidth: number,
  imgHeight: number,
  canvasWidth: number,
  canvasHeight: number,
  fitMode: SocialFitMode,
  zoom: number,
  panX: number,
  panY: number,
): { dx: number; dy: number; dw: number; dh: number } {
  const safeZoom = Math.max(0.25, Math.min(4, zoom));
  const scaleX = canvasWidth / imgWidth;
  const scaleY = canvasHeight / imgHeight;
  const baseScale = fitMode === 'contain' || fitMode === 'blur-fill'
    ? Math.min(scaleX, scaleY)
    : Math.max(scaleX, scaleY);

  const dw = imgWidth * baseScale * safeZoom;
  const dh = imgHeight * baseScale * safeZoom;
  const dx = (canvasWidth - dw) / 2 + (panX / 100) * (canvasWidth * 0.5);
  const dy = (canvasHeight - dh) / 2 + (panY / 100) * (canvasHeight * 0.5);
  return { dx, dy, dw, dh };
}

export function renderSocialCanvas(
  canvas: HTMLCanvasElement,
  image: DecodedImageHandle | null,
  state: SocialCanvasRenderState,
  includeGuides: boolean,
): void {
  const { width, height, circularMask } = state.preset;
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.save();
  ctx.clearRect(0, 0, width, height);

  if (circularMask) {
    const r = Math.min(width, height) / 2;
    ctx.beginPath();
    ctx.arc(width / 2, height / 2, r, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();
  }

  // Background gradient
  const grad = ctx.createLinearGradient(0, 0, width, height);
  grad.addColorStop(0, state.bgStart);
  grad.addColorStop(1, state.bgEnd);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  if (image && image.width > 0 && image.height > 0) {
    if (state.fitMode === 'blur-fill') {
      ctx.save();
      ctx.filter = 'blur(28px) brightness(0.75)';
      const bgRect = computeImageDrawRect(
        image.width,
        image.height,
        width,
        height,
        'cover',
        1.1,
        0,
        0,
      );
      ctx.drawImage(image.source, bgRect.dx, bgRect.dy, bgRect.dw, bgRect.dh);
      ctx.restore();
    }

    const rect = computeImageDrawRect(
      image.width,
      image.height,
      width,
      height,
      state.fitMode,
      state.zoom,
      state.panX,
      state.panY,
    );
    ctx.drawImage(image.source, rect.dx, rect.dy, rect.dw, rect.dh);
  }

  // Optional Headline & Subtitle overlay
  const headline = state.headline.trim();
  const subtitle = state.subtitle.trim();
  if (headline || subtitle) {
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = state.textColor;
    ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
    ctx.shadowBlur = Math.max(8, Math.round(height * 0.02));
    ctx.shadowOffsetY = Math.max(2, Math.round(height * 0.005));

    const titleSize = Math.max(28, Math.round(Math.min(width, height) * 0.1));
    const subSize = Math.max(18, Math.round(titleSize * 0.45));

    if (headline) {
      ctx.font = `800 ${titleSize}px system-ui, -apple-system, Segoe UI, sans-serif`;
      ctx.fillText(headline, width / 2, subtitle ? height * 0.46 : height * 0.5, width * 0.86);
    }
    if (subtitle) {
      ctx.font = `600 ${subSize}px system-ui, -apple-system, Segoe UI, sans-serif`;
      ctx.fillText(subtitle, width / 2, headline ? height * 0.59 : height * 0.5, width * 0.84);
    }
    ctx.restore();
  }

  if (circularMask && (state.ringWidth ?? 0) > 0) {
    const rw = state.ringWidth ?? 0;
    const r = Math.min(width, height) / 2 - rw / 2;
    ctx.beginPath();
    ctx.arc(width / 2, height / 2, r, 0, Math.PI * 2);
    ctx.lineWidth = rw;
    ctx.strokeStyle = state.ringColor ?? '#38bdf8';
    ctx.stroke();
  }

  ctx.restore();

  // Safe area guides (preview only, never exported)
  if (includeGuides && state.showGuides) {
    ctx.save();
    ctx.setLineDash([12, 8]);
    ctx.lineWidth = Math.max(2, Math.round(width / 450));
    ctx.font = `600 ${Math.max(16, Math.round(width / 55))}px system-ui, sans-serif`;

    for (const rect of state.preset.safeRects ?? []) {
      const col = rect.color ?? '#38bdf8';
      ctx.strokeStyle = col;
      ctx.strokeRect(rect.x, rect.y, rect.width, rect.height);
      ctx.fillStyle = col;
      ctx.fillText(rect.label, rect.x + 12, rect.y + Math.max(24, Math.round(width / 45)));
    }

    for (const circle of state.preset.safeCircles ?? []) {
      const col = circle.color ?? '#f59e0b';
      ctx.strokeStyle = col;
      ctx.beginPath();
      ctx.arc(circle.cx, circle.cy, circle.radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = col;
      ctx.fillText(circle.label, circle.cx - circle.radius + 10, circle.cy);
    }
    ctx.restore();
  }
}

export async function exportSocialCanvasBlob(
  image: DecodedImageHandle | null,
  state: SocialCanvasRenderState,
  format: CanvasOutputFormat,
  quality = 0.92,
): Promise<Blob> {
  const offscreen = document.createElement('canvas');
  renderSocialCanvas(offscreen, image, state, false);
  return canvasToBlob(offscreen, format, quality);
}
