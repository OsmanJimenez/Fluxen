import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const IMAGE_COMPARE_DEFINITION: ToolDefinition = {
  "id": "image-compare",
  "name": "Comparar imágenes",
  "shortDescription": "Contrasta dos imágenes lado a lado o con deslizador antes/después.",
  "description": "Contrasta dos imágenes lado a lado o con deslizador antes/después.",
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
  "operationId": "image-compare",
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
    "compare",
    "image compare",
    "images"
  ]
};

export const IMAGE_COMPARE_MANIFEST: FeatureManifest = {
  id: 'image-compare',
  title: "Comparar imágenes",
  shortDescription: "Contrasta dos imágenes lado a lado o con deslizador antes/después.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/image-compare',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./image-compare.component').then((m) => m.ImageCompareComponent),
};

export const IMAGE_COMPARE_FEATURE: FeatureEntry = {
  definition: IMAGE_COMPARE_DEFINITION,
  manifest: IMAGE_COMPARE_MANIFEST,
};
