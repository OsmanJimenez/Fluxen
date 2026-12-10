import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const SEPIA_FILTER_DEFINITION: ToolDefinition = {
  "id": "sepia-filter",
  "name": "Sepia Filter",
  "shortDescription": "Sepia Filter: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "Sepia Filter: procesa y transforma imágenes con vista previa y exportación directa.",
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
  "operationId": "sepia-filter",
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
    "sepia",
    "filter",
    "sepia filter",
    "images"
  ]
};

export const SEPIA_FILTER_MANIFEST: FeatureManifest = {
  id: 'sepia-filter',
  title: "Sepia Filter",
  shortDescription: "Sepia Filter: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/sepia-filter',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./sepia-filter.component').then((m) => m.SepiaFilterComponent),
};

export const SEPIA_FILTER_FEATURE: FeatureEntry = {
  definition: SEPIA_FILTER_DEFINITION,
  manifest: SEPIA_FILTER_MANIFEST,
};
