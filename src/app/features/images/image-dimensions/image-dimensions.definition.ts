import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const IMAGE_DIMENSIONS_DEFINITION: ToolDefinition = {
  "id": "image-dimensions",
  "name": "Imagen Dimensions",
  "shortDescription": "Imagen Dimensions: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "Imagen Dimensions: procesa y transforma imágenes con vista previa y exportación directa.",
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
  "operationId": "image-dimensions",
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
    "dimensions",
    "image dimensions",
    "images"
  ]
};

export const IMAGE_DIMENSIONS_MANIFEST: FeatureManifest = {
  id: 'image-dimensions',
  title: "Imagen Dimensions",
  shortDescription: "Imagen Dimensions: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/image-dimensions',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./image-dimensions.component').then((m) => m.ImageDimensionsComponent),
};

export const IMAGE_DIMENSIONS_FEATURE: FeatureEntry = {
  definition: IMAGE_DIMENSIONS_DEFINITION,
  manifest: IMAGE_DIMENSIONS_MANIFEST,
};
