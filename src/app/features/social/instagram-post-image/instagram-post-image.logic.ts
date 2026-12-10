import {
  computeImageDrawRect,
  SocialCanvasPreset,
} from '../../../infrastructure/images/social-canvas';

export const PRESETS: readonly SocialCanvasPreset[] = [
  {
    "id": "ig-square",
    "label": "Instagram Cuadrado 1:1",
    "width": 1080,
    "height": 1080,
    "defaultBgStart": "#833ab4",
    "defaultBgEnd": "#fd1d1d",
    "safeRects": [
      {
        "label": "Margen seguro feed (960×960)",
        "x": 60,
        "y": 60,
        "width": 960,
        "height": 960,
        "color": "#38bdf8"
      }
    ]
  },
  {
    "id": "ig-portrait",
    "label": "Instagram Vertical 4:5",
    "width": 1080,
    "height": 1350,
    "defaultBgStart": "#833ab4",
    "defaultBgEnd": "#fcb045",
    "safeRects": [
      {
        "label": "Recorte cuadrícula perfil (1080×1080)",
        "x": 0,
        "y": 135,
        "width": 1080,
        "height": 1080,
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
