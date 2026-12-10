import {
  computeImageDrawRect,
  SocialCanvasPreset,
} from '../../../infrastructure/images/social-canvas';

export const PRESETS: readonly SocialCanvasPreset[] = [
  {
    "id": "avatar-circle",
    "label": "Avatar Circular (800×800 PNG)",
    "width": 800,
    "height": 800,
    "circularMask": true,
    "defaultBgStart": "#0f172a",
    "defaultBgEnd": "#2563eb"
  },
  {
    "id": "avatar-square",
    "label": "Avatar Cuadrado (800×800)",
    "width": 800,
    "height": 800,
    "circularMask": false,
    "defaultBgStart": "#0f172a",
    "defaultBgEnd": "#2563eb",
    "safeCircles": [
      {
        "label": "Recorte circular en apps",
        "cx": 400,
        "cy": 400,
        "radius": 380,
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
