import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const IMAGE_TRANSFORM_DEFINITION: ToolDefinition = {
  "id": "image-transform",
  "name": "Rotar, Voltear & Recortar (Batch)",
  "shortDescription": "Rotar, Voltear & Recortar (Batch): procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "Rotar, Voltear & Recortar (Batch): procesa y transforma imágenes con vista previa y exportación directa.",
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
  "operationId": "image-transform",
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
    "transform",
    "rotate, flip & crop (batch)",
    "images"
  ]
};

export const IMAGE_TRANSFORM_MANIFEST: FeatureManifest = {
  id: 'image-transform',
  title: "Rotar, Voltear & Recortar (Batch)",
  shortDescription: "Rotar, Voltear & Recortar (Batch): procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/image-transform',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./image-transform.component').then((m) => m.ImageTransformComponent),
};

export const IMAGE_TRANSFORM_FEATURE: FeatureEntry = {
  definition: IMAGE_TRANSFORM_DEFINITION,
  manifest: IMAGE_TRANSFORM_MANIFEST,
};
