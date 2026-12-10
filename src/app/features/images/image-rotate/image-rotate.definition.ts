import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const IMAGE_ROTATE_DEFINITION: ToolDefinition = {
  "id": "image-rotate",
  "name": "Rotar imagen",
  "shortDescription": "Gira imágenes en incrementos de 90° o ángulos personalizados.",
  "description": "Gira imágenes en incrementos de 90° o ángulos personalizados.",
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
  "operationId": "image-rotate",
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
      "key": "angle",
      "label": "Ángulo de rotación",
      "type": "select",
      "defaultValue": "90",
      "options": [
        {
          "value": "90",
          "label": "90° derecha"
        },
        {
          "value": "180",
          "label": "180°"
        },
        {
          "value": "270",
          "label": "90° izquierda (270°)"
        }
      ]
    }
  ],
  "keywords": [
    "image",
    "rotate",
    "image rotator",
    "images"
  ]
};

export const IMAGE_ROTATE_MANIFEST: FeatureManifest = {
  id: 'image-rotate',
  title: "Rotar imagen",
  shortDescription: "Gira imágenes en incrementos de 90° o ángulos personalizados.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/image-rotate',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./image-rotate.component').then((m) => m.ImageRotateComponent),
};

export const IMAGE_ROTATE_FEATURE: FeatureEntry = {
  definition: IMAGE_ROTATE_DEFINITION,
  manifest: IMAGE_ROTATE_MANIFEST,
};
