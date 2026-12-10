import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const IMAGE_OPTIMIZER_DEFINITION: ToolDefinition = {
  "id": "image-optimizer",
  "name": "Imagen Optimizador",
  "shortDescription": "Imagen Optimizador: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "Imagen Optimizador: procesa y transforma imágenes con vista previa y exportación directa.",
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
  "operationId": "image-optimizer",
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
    "image",
    "optimizer",
    "image optimizer",
    "images"
  ]
};

export const IMAGE_OPTIMIZER_MANIFEST: FeatureManifest = {
  id: 'image-optimizer',
  title: "Imagen Optimizador",
  shortDescription: "Imagen Optimizador: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/image-optimizer',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./image-optimizer.component').then((m) => m.ImageOptimizerComponent),
};

export const IMAGE_OPTIMIZER_FEATURE: FeatureEntry = {
  definition: IMAGE_OPTIMIZER_DEFINITION,
  manifest: IMAGE_OPTIMIZER_MANIFEST,
};
