import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const IMAGE_PIXELATE_DEFINITION: ToolDefinition = {
  "id": "image-pixelate",
  "name": "Pixelar imagen",
  "shortDescription": "Aplica efecto mosaico con tamaño de bloque configurable.",
  "description": "Aplica efecto mosaico con tamaño de bloque configurable.",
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
  "operationId": "image-pixelate",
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
      "key": "pixelSize",
      "label": "Tamaño del bloque (px)",
      "type": "range",
      "defaultValue": 12,
      "min": 2,
      "max": 48,
      "step": 2,
      "unit": "px"
    }
  ],
  "keywords": [
    "image",
    "pixelate",
    "pixelate",
    "images"
  ]
};

export const IMAGE_PIXELATE_MANIFEST: FeatureManifest = {
  id: 'image-pixelate',
  title: "Pixelar imagen",
  shortDescription: "Aplica efecto mosaico con tamaño de bloque configurable.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/image-pixelate',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./image-pixelate.component').then((m) => m.ImagePixelateComponent),
};

export const IMAGE_PIXELATE_FEATURE: FeatureEntry = {
  definition: IMAGE_PIXELATE_DEFINITION,
  manifest: IMAGE_PIXELATE_MANIFEST,
};
