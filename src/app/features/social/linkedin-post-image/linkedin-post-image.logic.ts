import {
  computeImageDrawRect,
  SocialCanvasPreset,
} from '../../../infrastructure/images/social-canvas';

export const PRESETS: readonly SocialCanvasPreset[] = [
  {
    "id": "li-post",
    "label": "LinkedIn Feed / Artículo (1200×627)",
    "width": 1200,
    "height": 627,
    "defaultBgStart": "#0f172a",
    "defaultBgEnd": "#0a66c2",
    "safeRects": [
      {
        "label": "Margen seguro (1080×507)",
        "x": 60,
        "y": 60,
        "width": 1080,
        "height": 507,
        "color": "#38bdf8"
      }
    ]
  },
  {
    "id": "li-square",
    "label": "LinkedIn Cuadrado (1200×1200)",
    "width": 1200,
    "height": 1200,
    "defaultBgStart": "#0f172a",
    "defaultBgEnd": "#0284c7",
    "safeRects": [
      {
        "label": "Margen seguro (1080×1080)",
        "x": 60,
        "y": 60,
        "width": 1080,
        "height": 1080,
        "color": "#38bdf8"
      }
    ]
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
