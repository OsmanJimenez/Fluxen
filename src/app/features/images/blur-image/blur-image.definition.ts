import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const BLUR_IMAGE_DEFINITION: ToolDefinition = {
  "id": "blur-image",
  "name": "Blur Image",
  "shortDescription": "Image Blur Image Blur a whole image (for backgrounds)",
  "description": "Image Blur Image Blur a whole image (for backgrounds)",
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
  "operationId": "blur-image",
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
  "parameters": [
    {
      "key": "radius",
      "label": "Intensidad de desenfoque (pasadas)",
      "type": "range",
      "defaultValue": 3,
      "min": 1,
      "max": 6,
      "step": 1
    }
  ],
  "keywords": [
    "blur",
    "image",
    "blur image",
    "images"
  ]
};

export const BLUR_IMAGE_MANIFEST: FeatureManifest = {
  id: 'blur-image',
  title: "Blur Image",
  shortDescription: "Image Blur Image Blur a whole image (for backgrounds)",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/blur-image',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./blur-image.component').then((m) => m.BlurImageComponent),
};

export const BLUR_IMAGE_FEATURE: FeatureEntry = {
  definition: BLUR_IMAGE_DEFINITION,
  manifest: BLUR_IMAGE_MANIFEST,
};
