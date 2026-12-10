import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const BATCH_COMPRESS_DEFINITION: ToolDefinition = {
  "id": "batch-compress",
  "name": "Batch Compresor",
  "shortDescription": "Batch Compresor: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "Batch Compresor: procesa y transforma imágenes con vista previa y exportación directa.",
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
  "operationId": "batch-compress",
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
    "compress",
    "batch compressor",
    "images"
  ]
};

export const BATCH_COMPRESS_MANIFEST: FeatureManifest = {
  id: 'batch-compress',
  title: "Batch Compresor",
  shortDescription: "Batch Compresor: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/batch-compress',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./batch-compress.component').then((m) => m.BatchCompressComponent),
};

export const BATCH_COMPRESS_FEATURE: FeatureEntry = {
  definition: BATCH_COMPRESS_DEFINITION,
  manifest: BATCH_COMPRESS_MANIFEST,
};
