import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const BATCH_RESIZE_DEFINITION: ToolDefinition = {
  "id": "batch-resize",
  "name": "Batch Redimensionar",
  "shortDescription": "Batch Redimensionar: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "Batch Redimensionar: procesa y transforma imágenes con vista previa y exportación directa.",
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
  "operationId": "batch-resize",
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
    "resize",
    "batch resize",
    "images"
  ]
};

export const BATCH_RESIZE_MANIFEST: FeatureManifest = {
  id: 'batch-resize',
  title: "Batch Redimensionar",
  shortDescription: "Batch Redimensionar: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/batch-resize',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./batch-resize.component').then((m) => m.BatchResizeComponent),
};

export const BATCH_RESIZE_FEATURE: FeatureEntry = {
  definition: BATCH_RESIZE_DEFINITION,
  manifest: BATCH_RESIZE_MANIFEST,
};
