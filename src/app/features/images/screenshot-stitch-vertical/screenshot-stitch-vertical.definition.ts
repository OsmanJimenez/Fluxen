import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const SCREENSHOT_STITCH_VERTICAL_DEFINITION: ToolDefinition = {
  "id": "screenshot-stitch-vertical",
  "name": "Stitch Screenshots (Vertical)",
  "shortDescription": "Stitch Screenshots (Vertical): procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "Stitch Screenshots (Vertical): procesa y transforma imágenes con vista previa y exportación directa.",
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
  "operationId": "screenshot-stitch-vertical",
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
    "vertical",
    "stitch screenshots (vertical)",
    "images"
  ]
};

export const SCREENSHOT_STITCH_VERTICAL_MANIFEST: FeatureManifest = {
  id: 'screenshot-stitch-vertical',
  title: "Stitch Screenshots (Vertical)",
  shortDescription: "Stitch Screenshots (Vertical): procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/screenshot-stitch-vertical',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./screenshot-stitch-vertical.component').then((m) => m.ScreenshotStitchVerticalComponent),
};

export const SCREENSHOT_STITCH_VERTICAL_FEATURE: FeatureEntry = {
  definition: SCREENSHOT_STITCH_VERTICAL_DEFINITION,
  manifest: SCREENSHOT_STITCH_VERTICAL_MANIFEST,
};
