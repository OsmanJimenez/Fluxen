import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const BATCH_CONVERT_DEFINITION: ToolDefinition = {
  "id": "batch-convert",
  "name": "Batch Conversor",
  "shortDescription": "Batch Conversor: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "Batch Conversor: procesa y transforma imágenes con vista previa y exportación directa.",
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
  "operationId": "batch-convert",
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
    "convert",
    "batch converter",
    "images"
  ]
};

export const BATCH_CONVERT_MANIFEST: FeatureManifest = {
  id: 'batch-convert',
  title: "Batch Conversor",
  shortDescription: "Batch Conversor: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/batch-convert',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./batch-convert.component').then((m) => m.BatchConvertComponent),
};

export const BATCH_CONVERT_FEATURE: FeatureEntry = {
  definition: BATCH_CONVERT_DEFINITION,
  manifest: BATCH_CONVERT_MANIFEST,
};
