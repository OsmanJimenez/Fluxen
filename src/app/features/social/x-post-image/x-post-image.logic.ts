import {
  computeImageDrawRect,
  SocialCanvasPreset,
} from '../../../infrastructure/images/social-canvas';

export const PRESETS: readonly SocialCanvasPreset[] = [
  {
    "id": "x-post-16-9",
    "label": "X / Twitter Feed 16:9 (1600×900)",
    "width": 1600,
    "height": 900,
    "defaultBgStart": "#0f172a",
    "defaultBgEnd": "#0ea5e9",
    "safeRects": [
      {
        "label": "Margen seguro timeline (1440×780)",
        "x": 80,
        "y": 60,
        "width": 1440,
        "height": 780,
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
