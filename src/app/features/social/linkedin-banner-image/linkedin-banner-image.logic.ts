import {
  computeImageDrawRect,
  SocialCanvasPreset,
} from '../../../infrastructure/images/social-canvas';

export const PRESETS: readonly SocialCanvasPreset[] = [
  {
    "id": "li-banner",
    "label": "LinkedIn Perfil Banner 4:1",
    "width": 1584,
    "height": 396,
    "defaultBgStart": "#0a66c2",
    "defaultBgEnd": "#0f172a",
    "safeRects": [
      {
        "label": "Zona segura derecha (texto / branding)",
        "x": 420,
        "y": 40,
        "width": 1120,
        "height": 316,
        "color": "#38bdf8"
      }
    ],
    "safeCircles": [
      {
        "label": "Solapamiento avatar",
        "cx": 210,
        "cy": 360,
        "radius": 135,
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
