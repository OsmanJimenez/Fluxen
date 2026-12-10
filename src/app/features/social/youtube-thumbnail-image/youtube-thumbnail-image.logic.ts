import {
  computeImageDrawRect,
  SocialCanvasPreset,
} from '../../../infrastructure/images/social-canvas';

export const PRESETS: readonly SocialCanvasPreset[] = [
  {
    "id": "yt-thumb",
    "label": "YouTube Thumbnail HD 16:9 (1280×720)",
    "width": 1280,
    "height": 720,
    "defaultHeadline": "GUÍA COMPLETA",
    "defaultSubtitle": "Paso a paso en 5 minutos",
    "defaultBgStart": "#991b1b",
    "defaultBgEnd": "#18181b",
    "safeRects": [
      {
        "label": "Badge duración YT",
        "x": 1070,
        "y": 615,
        "width": 185,
        "height": 80,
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
