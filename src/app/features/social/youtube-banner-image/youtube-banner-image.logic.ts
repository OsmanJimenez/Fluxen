import {
  computeImageDrawRect,
  SocialCanvasPreset,
} from '../../../infrastructure/images/social-canvas';

export const PRESETS: readonly SocialCanvasPreset[] = [
  {
    "id": "yt-banner",
    "label": "YouTube Channel Art (2560×1440)",
    "width": 2560,
    "height": 1440,
    "defaultBgStart": "#18181b",
    "defaultBgEnd": "#dc2626",
    "safeRects": [
      {
        "label": "Banda Escritorio (2560×423)",
        "x": 0,
        "y": 508,
        "width": 2560,
        "height": 423,
        "color": "#38bdf8"
      },
      {
        "label": "Zona segura Móvil + Todos los dispositivos (1546×423)",
        "x": 507,
        "y": 508,
        "width": 1546,
        "height": 423,
        "color": "#22c55e"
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
