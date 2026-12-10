import { CanvasOutputFormat, canvasToBlob, decodeImageFile } from './canvas-io';

export type MockupFrameKind = 'browser' | 'macos' | 'windows' | 'laptop' | 'phone' | 'studio';

export interface MockupRenderConfig {
  readonly kind: MockupFrameKind;
  readonly titleText: string;
  readonly paddingPx: number;
  readonly bgStart: string;
  readonly bgEnd: string;
  readonly darkChrome: boolean;
  readonly cornerRadiusPx: number;
  readonly format: CanvasOutputFormat;
}

export function computeMockupDimensions(
  imgW: number,
  imgH: number,
  kind: MockupFrameKind,
  paddingPx: number,
): { width: number; height: number; chromeTop: number; extraBottom: number; bezel: number } {
  const pad = Math.max(0, Math.round(paddingPx));
  const chromeTop =
    kind === 'browser' ? 52 : kind === 'macos' || kind === 'windows' ? 40 : kind === 'phone' ? 36 : 0;
  const bezel = kind === 'laptop' ? 24 : kind === 'phone' ? 18 : 0;
  const extraBottom = kind === 'laptop' ? 36 : kind === 'phone' ? 36 : 0;
  return {
    width: imgW + (pad + bezel) * 2,
    height: imgH + chromeTop + extraBottom + (pad + bezel) * 2,
    chromeTop,
    extraBottom,
    bezel,
  };
}

function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  const rad = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}

export async function renderMockupCanvas(
  file: File,
  config: MockupRenderConfig,
): Promise<{ blob: Blob; width: number; height: number }> {
  const decoded = await decodeImageFile(file);
  try {
    const pad = Math.max(0, Math.round(config.paddingPx));
    const dims = computeMockupDimensions(decoded.width, decoded.height, config.kind, pad);
    const canvas = document.createElement('canvas');
    canvas.width = dims.width;
    canvas.height = dims.height;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Contexto 2D no disponible.');

    // Gradient backdrop
    const grad = ctx.createLinearGradient(0, 0, dims.width, dims.height);
    grad.addColorStop(0, config.bgStart);
    grad.addColorStop(1, config.bgEnd);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, dims.width, dims.height);

    const winX = pad;
    const winY = pad;
    const winW = decoded.width + dims.bezel * 2;
    const winH = decoded.height + dims.chromeTop + dims.bezel * 2 + (config.kind === 'phone' ? dims.extraBottom : 0);
    const radius = Math.max(0, Math.round(config.cornerRadiusPx));

    // Drop shadow
    ctx.save();
    ctx.shadowColor = 'rgba(15, 23, 42, 0.36)';
    ctx.shadowBlur = 40;
    ctx.shadowOffsetY = 16;
    ctx.fillStyle = config.darkChrome ? '#0f172a' : '#ffffff';
    roundRectPath(ctx, winX, winY, winW, winH, radius);
    ctx.fill();
    ctx.restore();

    // Clipped window / device shell
    ctx.save();
    roundRectPath(ctx, winX, winY, winW, winH, radius);
    ctx.clip();

    const chromeBg = config.darkChrome ? '#1e293b' : '#f1f5f9';
    const chromeFg = config.darkChrome ? '#e2e8f0' : '#334155';

    if (config.kind === 'browser' || config.kind === 'macos') {
      ctx.fillStyle = chromeBg;
      ctx.fillRect(winX, winY, winW, dims.chromeTop);
      const dots = ['#ef4444', '#f59e0b', '#22c55e'];
      dots.forEach((col, i) => {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(winX + 22 + i * 20, winY + dims.chromeTop / 2, 6, 0, Math.PI * 2);
        ctx.fill();
      });

      if (config.kind === 'browser') {
        const barW = Math.min(winW * 0.55, 420);
        const barH = 26;
        const barX = winX + (winW - barW) / 2;
        const barY = winY + (dims.chromeTop - barH) / 2;
        ctx.fillStyle = config.darkChrome ? '#0f172a' : '#ffffff';
        roundRectPath(ctx, barX, barY, barW, barH, 8);
        ctx.fill();
        ctx.fillStyle = chromeFg;
        ctx.font = '500 13px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(config.titleText || 'https://fluxen.app', barX + barW / 2, barY + barH / 2, barW - 16);
      } else if (config.titleText) {
        ctx.fillStyle = chromeFg;
        ctx.font = '600 13px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(config.titleText, winX + winW / 2, winY + dims.chromeTop / 2, winW - 160);
      }
    } else if (config.kind === 'windows') {
      ctx.fillStyle = chromeBg;
      ctx.fillRect(winX, winY, winW, dims.chromeTop);
      ctx.fillStyle = chromeFg;
      ctx.font = '600 13px "Segoe UI", system-ui, sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(config.titleText || 'Ventana de Windows', winX + 16, winY + dims.chromeTop / 2, winW - 140);
      ctx.textAlign = 'center';
      ctx.font = '400 14px "Segoe UI", system-ui, sans-serif';
      ctx.fillText('—', winX + winW - 92, winY + dims.chromeTop / 2);
      ctx.fillText('□', winX + winW - 56, winY + dims.chromeTop / 2);
      ctx.fillText('✕', winX + winW - 22, winY + dims.chromeTop / 2);
    } else if (config.kind === 'laptop' || config.kind === 'phone') {
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(winX, winY, winW, winH);
      if (config.kind === 'phone') {
        // Dynamic island / notch pill
        const pillW = Math.min(110, winW * 0.28);
        ctx.fillStyle = '#020617';
        roundRectPath(ctx, winX + (winW - pillW) / 2, winY + 12, pillW, 18, 9);
        ctx.fill();
        // Bottom home indicator
        ctx.fillStyle = 'rgba(255,255,255,0.45)';
        roundRectPath(ctx, winX + (winW - 100) / 2, winY + winH - 16, 100, 4, 2);
        ctx.fill();
      }
    }

    ctx.drawImage(
      decoded.source,
      winX + dims.bezel,
      winY + dims.chromeTop + dims.bezel,
      decoded.width,
      decoded.height,
    );
    ctx.restore();

    if (config.kind === 'laptop') {
      const baseY = winY + winH - 2;
      const baseW = winW + Math.min(120, pad * 1.4);
      const baseX = (dims.width - baseW) / 2;
      ctx.fillStyle = '#cbd5e1';
      roundRectPath(ctx, baseX, baseY, baseW, 20, 8);
      ctx.fill();
      ctx.fillStyle = '#94a3b8';
      roundRectPath(ctx, dims.width / 2 - 44, baseY, 88, 6, 3);
      ctx.fill();
    }

    const blob = await canvasToBlob(canvas, config.format, 0.92);
    return { blob, width: dims.width, height: dims.height };
  } finally {
    decoded.dispose();
  }
}
