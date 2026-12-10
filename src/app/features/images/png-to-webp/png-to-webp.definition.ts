import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PNG_TO_WEBP_DEFINITION: ToolDefinition = {
  "id": "png-to-webp",
  "name": "PNG a WebP",
  "shortDescription": "PNG a WebP: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "PNG a WebP: procesa y transforma imágenes con vista previa y exportación directa.",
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
  "operationId": "png-to-webp",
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
    "png",
    "to",
    "webp",
    "png to webp",
    "images"
  ]
};

export const PNG_TO_WEBP_MANIFEST: FeatureManifest = {
  id: 'png-to-webp',
  title: "PNG a WebP",
  shortDescription: "PNG a WebP: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/png-to-webp',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./png-to-webp.component').then((m) => m.PngToWebpComponent),
};

export const PNG_TO_WEBP_FEATURE: FeatureEntry = {
  definition: PNG_TO_WEBP_DEFINITION,
  manifest: PNG_TO_WEBP_MANIFEST,
};
