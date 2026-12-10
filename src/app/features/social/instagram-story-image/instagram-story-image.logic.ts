import {
  computeImageDrawRect,
  SocialCanvasPreset,
} from '../../../infrastructure/images/social-canvas';

export const PRESETS: readonly SocialCanvasPreset[] = [
  {
    "id": "ig-story",
    "label": "Instagram Story / Reel 9:16",
    "width": 1080,
    "height": 1920,
    "defaultBgStart": "#1e1b4b",
    "defaultBgEnd": "#ec4899",
    "safeRects": [
      {
        "label": "Área segura Story (1080×1330)",
        "x": 40,
        "y": 250,
        "width": 1000,
        "height": 1330,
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
