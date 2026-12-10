import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const IMAGE_TO_ICO_DEFINITION: ToolDefinition = {
  "id": "image-to-ico",
  "name": "Image to ICO",
  "shortDescription": "Image · SVG Image to ICO Convert PNG, JPG or SVG to a multi-size .ico file",
  "description": "Image · SVG Image to ICO Convert PNG, JPG or SVG to a multi-size .ico file",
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
  "operationId": "image-to-ico",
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
      "key": "size",
      "label": "Tamaño del icono (px)",
      "type": "select",
      "defaultValue": "64",
      "options": [
        {
          "value": "32",
          "label": "32×32"
        },
        {
          "value": "64",
          "label": "64×64"
        },
        {
          "value": "128",
          "label": "128×128"
        },
        {
          "value": "256",
          "label": "256×256"
        }
      ]
    }
  ],
  "keywords": [
    "image",
    "to",
    "ico",
    "image to ico",
    "images"
  ]
};

export const IMAGE_TO_ICO_MANIFEST: FeatureManifest = {
  id: 'image-to-ico',
  title: "Image to ICO",
  shortDescription: "Image · SVG Image to ICO Convert PNG, JPG or SVG to a multi-size .ico file",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/image-to-ico',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./image-to-ico.component').then((m) => m.ImageToIcoComponent),
};

export const IMAGE_TO_ICO_FEATURE: FeatureEntry = {
  definition: IMAGE_TO_ICO_DEFINITION,
  manifest: IMAGE_TO_ICO_MANIFEST,
};
