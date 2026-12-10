import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const IMAGE_TO_ASCII_DEFINITION: ToolDefinition = {
  "id": "image-to-ascii",
  "name": "Imagen a ASCII Art",
  "shortDescription": "Imagen a ASCII Art: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "Imagen a ASCII Art: procesa y transforma imágenes con vista previa y exportación directa.",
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
  "operationId": "image-to-ascii",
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
    "to",
    "ascii",
    "image to ascii art",
    "images"
  ]
};

export const IMAGE_TO_ASCII_MANIFEST: FeatureManifest = {
  id: 'image-to-ascii',
  title: "Imagen a ASCII Art",
  shortDescription: "Imagen a ASCII Art: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/image-to-ascii',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./image-to-ascii.component').then((m) => m.ImageToAsciiComponent),
};

export const IMAGE_TO_ASCII_FEATURE: FeatureEntry = {
  definition: IMAGE_TO_ASCII_DEFINITION,
  manifest: IMAGE_TO_ASCII_MANIFEST,
};
