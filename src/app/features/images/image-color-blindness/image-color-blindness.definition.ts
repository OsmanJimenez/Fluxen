import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const IMAGE_COLOR_BLINDNESS_DEFINITION: ToolDefinition = {
  "id": "image-color-blindness",
  "name": "Color Blindness Check (Imagen)",
  "shortDescription": "Color Blindness Check (Imagen): procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "Color Blindness Check (Imagen): procesa y transforma imágenes con vista previa y exportación directa.",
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
  "operationId": "image-color-blindness",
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
    "color",
    "blindness",
    "color blindness check (image)",
    "images"
  ]
};

export const IMAGE_COLOR_BLINDNESS_MANIFEST: FeatureManifest = {
  id: 'image-color-blindness',
  title: "Color Blindness Check (Imagen)",
  shortDescription: "Color Blindness Check (Imagen): procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/image-color-blindness',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./image-color-blindness.component').then((m) => m.ImageColorBlindnessComponent),
};

export const IMAGE_COLOR_BLINDNESS_FEATURE: FeatureEntry = {
  definition: IMAGE_COLOR_BLINDNESS_DEFINITION,
  manifest: IMAGE_COLOR_BLINDNESS_MANIFEST,
};
