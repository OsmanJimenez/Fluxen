import {
  computeImageDrawRect,
  SocialCanvasPreset,
} from '../../../infrastructure/images/social-canvas';

export const PRESETS: readonly SocialCanvasPreset[] = [
  {
    "id": "x-header",
    "label": "X / Twitter Header 3:1",
    "width": 1500,
    "height": 500,
    "defaultBgStart": "#09090b",
    "defaultBgEnd": "#1d4ed8",
    "safeRects": [
      {
        "label": "Banda segura visible (1500×360)",
        "x": 0,
        "y": 70,
        "width": 1500,
        "height": 360,
        "color": "#38bdf8"
      }
    ],
    "safeCircles": [
      {
        "label": "Avatar perfil",
        "cx": 185,
        "cy": 450,
        "radius": 145,
        "color": "#f59e0b"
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
