import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const BATCH_IMAGES_DEFINITION: ToolDefinition = {
  "id": "batch-images",
  "name": "Batch Imagen Processor",
  "shortDescription": "Batch Imagen Processor: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "Batch Imagen Processor: procesa y transforma imágenes con vista previa y exportación directa.",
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
  "operationId": "batch-images",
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
    "batch",
    "images",
    "batch image processor",
    "images"
  ]
};

export const BATCH_IMAGES_MANIFEST: FeatureManifest = {
  id: 'batch-images',
  title: "Batch Imagen Processor",
  shortDescription: "Batch Imagen Processor: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/batch-images',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./batch-images.component').then((m) => m.BatchImagesComponent),
};

export const BATCH_IMAGES_FEATURE: FeatureEntry = {
  definition: BATCH_IMAGES_DEFINITION,
  manifest: BATCH_IMAGES_MANIFEST,
};
