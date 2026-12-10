import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const IMAGE_TO_BASE64_DEFINITION: ToolDefinition = {
  "id": "image-to-base64",
  "name": "Image to Base64",
  "shortDescription": "Image Image to Base64 Encode an image as a Base64 data URI for HTML or CSS",
  "description": "Image Image to Base64 Encode an image as a Base64 data URI for HTML or CSS",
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
  "operationId": "image-to-base64",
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
    "to",
    "base64",
    "image to base64",
    "images"
  ]
};

export const IMAGE_TO_BASE64_MANIFEST: FeatureManifest = {
  id: 'image-to-base64',
  title: "Image to Base64",
  shortDescription: "Image Image to Base64 Encode an image as a Base64 data URI for HTML or CSS",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/image-to-base64',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./image-to-base64.component').then((m) => m.ImageToBase64Component),
};

export const IMAGE_TO_BASE64_FEATURE: FeatureEntry = {
  definition: IMAGE_TO_BASE64_DEFINITION,
  manifest: IMAGE_TO_BASE64_MANIFEST,
};
