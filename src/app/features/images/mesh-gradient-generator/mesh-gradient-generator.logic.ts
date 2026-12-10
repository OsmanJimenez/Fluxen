import { canvasToBlob } from '../../../infrastructure/images/canvas-io';

export interface MeshBlobNode {
  readonly xPct: number;
  readonly yPct: number;
  readonly radiusPct: number;
  readonly color: string;
}

export interface MeshGradientConfig {
  readonly baseColor: string;
  readonly nodes: readonly MeshBlobNode[];
}

export const DEFAULT_MESH_NODES: readonly MeshBlobNode[] = [
  { xPct: 18, yPct: 22, radiusPct: 62, color: '#38bdf8' },
  { xPct: 82, yPct: 18, radiusPct: 58, color: '#818cf8' },
  { xPct: 76, yPct: 82, radiusPct: 64, color: '#f472b6' },
  { xPct: 20, yPct: 80, radiusPct: 60, color: '#34d399' },
];

export function buildMeshCssValue(config: MeshGradientConfig): string {
  const layers = config.nodes.map(
    (n) => `radial-gradient(circle at ${n.xPct}% ${n.yPct}%, ${n.color} 0%, transparent ${n.radiusPct}%)`,
  );
  return `${layers.join(', ')}, ${config.baseColor}`;
}

export function buildMeshCssCode(config: MeshGradientConfig): string {
  return `background: ${buildMeshCssValue(config)};`;
}

export async function renderMeshPng(
  config: MeshGradientConfig,
  width = 1920,
  height = 1080,
): Promise<Blob> {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Contexto 2D no disponible.');

  ctx.fillStyle = config.baseColor;
  ctx.fillRect(0, 0, width, height);

  const diag = Math.hypot(width, height);
  for (const node of config.nodes) {
    const cx = (node.xPct / 100) * width;
    const cy = (node.yPct / 100) * height;
    const r = (node.radiusPct / 100) * diag * 0.55;
    const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
    grad.addColorStop(0, node.color);
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);
  }
  return canvasToBlob(canvas, 'png');
}
