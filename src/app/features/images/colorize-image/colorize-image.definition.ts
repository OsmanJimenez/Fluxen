import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const COLORIZE_IMAGE_DEFINITION: ToolDefinition = {
  "id": "colorize-image",
  "name": "Colorize Imagen",
  "shortDescription": "Colorize Imagen: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "Colorize Imagen: procesa y transforma imágenes con vista previa y exportación directa.",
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
  "operationId": "colorize-image",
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
    "colorize",
    "image",
    "colorize image",
    "images"
  ]
};

export const COLORIZE_IMAGE_MANIFEST: FeatureManifest = {
  id: 'colorize-image',
  title: "Colorize Imagen",
  shortDescription: "Colorize Imagen: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/colorize-image',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./colorize-image.component').then((m) => m.ColorizeImageComponent),
};

export const COLORIZE_IMAGE_FEATURE: FeatureEntry = {
  definition: COLORIZE_IMAGE_DEFINITION,
  manifest: COLORIZE_IMAGE_MANIFEST,
};
