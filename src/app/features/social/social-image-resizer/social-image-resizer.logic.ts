import {
  computeImageDrawRect,
  SocialCanvasPreset,
} from '../../../infrastructure/images/social-canvas';

export const PRESETS: readonly SocialCanvasPreset[] = [
  {
    "id": "ig-sq",
    "label": "Instagram Post 1:1",
    "width": 1080,
    "height": 1080,
    "defaultBgStart": "#0f172a",
    "defaultBgEnd": "#1e293b"
  },
  {
    "id": "ig-st",
    "label": "Instagram Story 9:16",
    "width": 1080,
    "height": 1920,
    "defaultBgStart": "#0f172a",
    "defaultBgEnd": "#1e293b",
    "safeRects": [
      {
        "label": "Safe Story",
        "x": 40,
        "y": 250,
        "width": 1000,
        "height": 1330,
        "color": "#22c55e"
      }
    ]
  },
  {
    "id": "li-post",
    "label": "LinkedIn Post",
    "width": 1200,
    "height": 627,
    "defaultBgStart": "#0f172a",
    "defaultBgEnd": "#1e293b"
  },
  {
    "id": "li-banner",
    "label": "LinkedIn Banner",
    "width": 1584,
    "height": 396,
    "defaultBgStart": "#0f172a",
    "defaultBgEnd": "#1e293b"
  },
  {
    "id": "x-post",
    "label": "X / Twitter Post",
    "width": 1600,
    "height": 900,
    "defaultBgStart": "#0f172a",
    "defaultBgEnd": "#1e293b"
  },
  {
    "id": "x-header",
    "label": "X / Twitter Header",
    "width": 1500,
    "height": 500,
    "defaultBgStart": "#0f172a",
    "defaultBgEnd": "#1e293b"
  },
  {
    "id": "yt-thumb",
    "label": "YouTube Thumbnail",
    "width": 1280,
    "height": 720,
    "defaultBgStart": "#0f172a",
    "defaultBgEnd": "#1e293b"
  },
  {
    "id": "yt-banner",
    "label": "YouTube Banner",
    "width": 2560,
    "height": 1440,
    "defaultBgStart": "#0f172a",
    "defaultBgEnd": "#1e293b",
    "safeRects": [
      {
        "label": "Safe Mobile/Desktop (1546×423)",
        "x": 507,
        "y": 508,
        "width": 1546,
        "height": 423,
        "color": "#22c55e"
      }
    ]
  },
  {
    "id": "og",
    "label": "Open Graph Card",
    "width": 1200,
    "height": 630,
    "defaultBgStart": "#0f172a",
    "defaultBgEnd": "#1e293b"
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
