import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const SHARPEN_IMAGE_DEFINITION: ToolDefinition = {
  "id": "sharpen-image",
  "name": "Sharpen Imagen",
  "shortDescription": "Sharpen Imagen: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "Sharpen Imagen: procesa y transforma imágenes con vista previa y exportación directa.",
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
  "operationId": "sharpen-image",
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
    "sharpen",
    "image",
    "sharpen image",
    "images"
  ]
};

export const SHARPEN_IMAGE_MANIFEST: FeatureManifest = {
  id: 'sharpen-image',
  title: "Sharpen Imagen",
  shortDescription: "Sharpen Imagen: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/sharpen-image',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./sharpen-image.component').then((m) => m.SharpenImageComponent),
};

export const SHARPEN_IMAGE_FEATURE: FeatureEntry = {
  definition: SHARPEN_IMAGE_DEFINITION,
  manifest: SHARPEN_IMAGE_MANIFEST,
};
