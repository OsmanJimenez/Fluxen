import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const CIRCLE_CROP_DEFINITION: ToolDefinition = {
  "id": "circle-crop",
  "name": "Circle Recortar",
  "shortDescription": "Circle Recortar: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "Circle Recortar: procesa y transforma imágenes con vista previa y exportación directa.",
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
  "operationId": "circle-crop",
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
    "circle",
    "crop",
    "circle crop",
    "images"
  ]
};

export const CIRCLE_CROP_MANIFEST: FeatureManifest = {
  id: 'circle-crop',
  title: "Circle Recortar",
  shortDescription: "Circle Recortar: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/circle-crop',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./circle-crop.component').then((m) => m.CircleCropComponent),
};

export const CIRCLE_CROP_FEATURE: FeatureEntry = {
  definition: CIRCLE_CROP_DEFINITION,
  manifest: CIRCLE_CROP_MANIFEST,
};
