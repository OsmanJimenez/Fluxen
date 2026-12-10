import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PLACEHOLDER_IMAGE_DEFINITION: ToolDefinition = {
  "id": "placeholder-image",
  "name": "Placeholder Imagen Generador",
  "shortDescription": "Placeholder Imagen Generador: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "Placeholder Imagen Generador: procesa y transforma imágenes con vista previa y exportación directa.",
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
  "minFiles": 0,
  "maxFiles": 20,
  "engineId": "native-canvas",
  "operationId": "placeholder-image",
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
    "placeholder",
    "image",
    "placeholder image generator",
    "images"
  ]
};

export const PLACEHOLDER_IMAGE_MANIFEST: FeatureManifest = {
  id: 'placeholder-image',
  title: "Placeholder Imagen Generador",
  shortDescription: "Placeholder Imagen Generador: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/placeholder-image',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./placeholder-image.component').then((m) => m.PlaceholderImageComponent),
};

export const PLACEHOLDER_IMAGE_FEATURE: FeatureEntry = {
  definition: PLACEHOLDER_IMAGE_DEFINITION,
  manifest: PLACEHOLDER_IMAGE_MANIFEST,
};
