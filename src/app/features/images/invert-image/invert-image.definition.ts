import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const INVERT_IMAGE_DEFINITION: ToolDefinition = {
  "id": "invert-image",
  "name": "Invert Colores",
  "shortDescription": "Invert Colores: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "Invert Colores: procesa y transforma imágenes con vista previa y exportación directa.",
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
  "operationId": "invert-image",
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
    "invert",
    "image",
    "invert colors",
    "images"
  ]
};

export const INVERT_IMAGE_MANIFEST: FeatureManifest = {
  id: 'invert-image',
  title: "Invert Colores",
  shortDescription: "Invert Colores: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/invert-image',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./invert-image.component').then((m) => m.InvertImageComponent),
};

export const INVERT_IMAGE_FEATURE: FeatureEntry = {
  definition: INVERT_IMAGE_DEFINITION,
  manifest: INVERT_IMAGE_MANIFEST,
};
