import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const GRAYSCALE_IMAGE_DEFINITION: ToolDefinition = {
  "id": "grayscale-image",
  "name": "Grayscale Imagen",
  "shortDescription": "Grayscale Imagen: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "Grayscale Imagen: procesa y transforma imágenes con vista previa y exportación directa.",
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
  "operationId": "grayscale-image",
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
    "grayscale",
    "image",
    "grayscale image",
    "images"
  ]
};

export const GRAYSCALE_IMAGE_MANIFEST: FeatureManifest = {
  id: 'grayscale-image',
  title: "Grayscale Imagen",
  shortDescription: "Grayscale Imagen: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/grayscale-image',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./grayscale-image.component').then((m) => m.GrayscaleImageComponent),
};

export const GRAYSCALE_IMAGE_FEATURE: FeatureEntry = {
  definition: GRAYSCALE_IMAGE_DEFINITION,
  manifest: GRAYSCALE_IMAGE_MANIFEST,
};
