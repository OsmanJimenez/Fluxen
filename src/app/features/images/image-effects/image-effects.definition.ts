import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const IMAGE_EFFECTS_DEFINITION: ToolDefinition = {
  "id": "image-effects",
  "name": "Imagen Effects",
  "shortDescription": "Imagen Effects: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "Imagen Effects: procesa y transforma imágenes con vista previa y exportación directa.",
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
  "operationId": "image-effects",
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
    "effects",
    "image effects",
    "images"
  ]
};

export const IMAGE_EFFECTS_MANIFEST: FeatureManifest = {
  id: 'image-effects',
  title: "Imagen Effects",
  shortDescription: "Imagen Effects: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/image-effects',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./image-effects.component').then((m) => m.ImageEffectsComponent),
};

export const IMAGE_EFFECTS_FEATURE: FeatureEntry = {
  definition: IMAGE_EFFECTS_DEFINITION,
  manifest: IMAGE_EFFECTS_MANIFEST,
};
