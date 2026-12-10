import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const IMAGE_FLIP_DEFINITION: ToolDefinition = {
  "id": "image-flip",
  "name": "Image Flipper",
  "shortDescription": "Image Image Flipper Mirror an image horizontally or vertically",
  "description": "Image Image Flipper Mirror an image horizontally or vertically",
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
  "operationId": "image-flip",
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
      "key": "direction",
      "label": "Eje de volteo",
      "type": "select",
      "defaultValue": "horizontal",
      "options": [
        {
          "value": "horizontal",
          "label": "Horizontal (espejo)"
        },
        {
          "value": "vertical",
          "label": "Vertical (invertir)"
        }
      ]
    }
  ],
  "keywords": [
    "image",
    "flip",
    "image flipper",
    "images"
  ]
};

export const IMAGE_FLIP_MANIFEST: FeatureManifest = {
  id: 'image-flip',
  title: "Image Flipper",
  shortDescription: "Image Image Flipper Mirror an image horizontally or vertically",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/image-flip',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./image-flip.component').then((m) => m.ImageFlipComponent),
};

export const IMAGE_FLIP_FEATURE: FeatureEntry = {
  definition: IMAGE_FLIP_DEFINITION,
  manifest: IMAGE_FLIP_MANIFEST,
};
