import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const SCREENSHOT_STITCH_HORIZONTAL_DEFINITION: ToolDefinition = {
  "id": "screenshot-stitch-horizontal",
  "name": "Stitch Imágenes (Side by Side)",
  "shortDescription": "Stitch Imágenes (Side by Side): procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "Stitch Imágenes (Side by Side): procesa y transforma imágenes con vista previa y exportación directa.",
  "category": "images",
  "icon": "fx-image",
  "archetype": "file-workspace",
  "inputFormats": [
    "png",
    "jpg",
    "webp"
  ],
  "acceptAttribute": ".png,.jpg,.jpeg,.webp,.avif,.bmp,.gif,.svg,image/*",
  "outputFormats": [
    "png"
  ],
  "minFiles": 1,
  "maxFiles": 20,
  "engineId": "native-canvas",
  "operationId": "screenshot-stitch-horizontal",
  "operationType": "transform",
  "fidelity": "lossy",
  "limitations": [
    "Procesamiento 100 % local en tu dispositivo."
  ],
  "requiredCapabilities": [],
  "offlineCapable": true,
  "requiresExternalNetwork": false,
  "supportsBatch": true,
  "supportsCancel": true,
  "supportsRealProgress": true,
  "supportsPreview": true,
  "supportsPipeline": true,
  "availability": "available",
  "parameters": [],
  "keywords": [
    "screenshot",
    "stitch",
    "horizontal",
    "stitch images (side by side)",
    "images"
  ]
};

export const SCREENSHOT_STITCH_HORIZONTAL_MANIFEST: FeatureManifest = {
  id: 'screenshot-stitch-horizontal',
  title: "Stitch Imágenes (Side by Side)",
  shortDescription: "Stitch Imágenes (Side by Side): procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/screenshot-stitch-horizontal',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./screenshot-stitch-horizontal.component').then((m) => m.ScreenshotStitchHorizontalComponent),
};

export const SCREENSHOT_STITCH_HORIZONTAL_FEATURE: FeatureEntry = {
  definition: SCREENSHOT_STITCH_HORIZONTAL_DEFINITION,
  manifest: SCREENSHOT_STITCH_HORIZONTAL_MANIFEST,
};
