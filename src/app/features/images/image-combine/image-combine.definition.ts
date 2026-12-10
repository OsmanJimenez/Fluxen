import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const IMAGE_COMBINE_DEFINITION: ToolDefinition = {
  "id": "image-combine",
  "name": "Imagen Combiner",
  "shortDescription": "Imagen Combiner: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "Imagen Combiner: procesa y transforma imágenes con vista previa y exportación directa.",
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
  "operationId": "image-combine",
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
    "combine",
    "image combiner",
    "images"
  ]
};

export const IMAGE_COMBINE_MANIFEST: FeatureManifest = {
  id: 'image-combine',
  title: "Imagen Combiner",
  shortDescription: "Imagen Combiner: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/image-combine',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./image-combine.component').then((m) => m.ImageCombineComponent),
};

export const IMAGE_COMBINE_FEATURE: FeatureEntry = {
  definition: IMAGE_COMBINE_DEFINITION,
  manifest: IMAGE_COMBINE_MANIFEST,
};
