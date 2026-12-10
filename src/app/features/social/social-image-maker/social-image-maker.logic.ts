import {
  computeImageDrawRect,
  SocialCanvasPreset,
} from '../../../infrastructure/images/social-canvas';

export const PRESETS: readonly SocialCanvasPreset[] = [
  {
    "id": "og-card",
    "label": "Open Graph / Link Preview (1200×630)",
    "width": 1200,
    "height": 630,
    "defaultHeadline": "Fluxen Digital Toolkit",
    "defaultSubtitle": "100% local · Privacidad sin servidores",
    "defaultBgStart": "#0f172a",
    "defaultBgEnd": "#4f46e5",
    "safeRects": [
      {
        "label": "Margen seguro OG (1080×510)",
        "x": 60,
        "y": 60,
        "width": 1080,
        "height": 510,
        "color": "#38bdf8"
      }
    ]
  },
  {
    "id": "square-card",
    "label": "Tarjeta Cuadrada (1080×1080)",
    "width": 1080,
    "height": 1080,
    "defaultHeadline": "Fluxen Digital Toolkit",
    "defaultSubtitle": "100% local · Privacidad sin servidores",
    "defaultBgStart": "#0f172a",
    "defaultBgEnd": "#7c3aed"
  },
  {
    "id": "wide-card",
    "label": "Panorámica 16:9 (1600×900)",
    "width": 1600,
    "height": 900,
    "defaultHeadline": "Fluxen Digital Toolkit",
    "defaultSubtitle": "100% local · Privacidad sin servidores",
    "defaultBgStart": "#111827",
    "defaultBgEnd": "#0284c7"
  }
];

export function getPrimaryPreset(): SocialCanvasPreset {
  return PRESETS[0];
}

export function calculateFitRect(
  sourceWidth: number,
  sourceHeight: number,
  preset: SocialCanvasPreset = PRESETS[0],
): { dx: number; dy: number; dw: number; dh: number } {
  return computeImageDrawRect(
    sourceWidth,
    sourceHeight,
    preset.width,
    preset.height,
    'cover',
    1,
    0,
    0,
  );
}
