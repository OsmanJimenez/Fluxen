import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const SCREENSHOT_STUDIO_DEFINITION: ToolDefinition = {
  "id": "screenshot-studio",
  "name": "Screenshot Studio",
  "shortDescription": "Screenshot Studio: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "Screenshot Studio: procesa y transforma imágenes con vista previa y exportación directa.",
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
  "operationId": "screenshot-studio",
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
    "studio",
    "screenshot studio",
    "images"
  ]
};

export const SCREENSHOT_STUDIO_MANIFEST: FeatureManifest = {
  id: 'screenshot-studio',
  title: "Screenshot Studio",
  shortDescription: "Screenshot Studio: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/screenshot-studio',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./screenshot-studio.component').then((m) => m.ScreenshotStudioComponent),
};

export const SCREENSHOT_STUDIO_FEATURE: FeatureEntry = {
  definition: SCREENSHOT_STUDIO_DEFINITION,
  manifest: SCREENSHOT_STUDIO_MANIFEST,
};
