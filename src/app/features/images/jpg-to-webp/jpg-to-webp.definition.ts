import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const JPG_TO_WEBP_DEFINITION: ToolDefinition = {
  "id": "jpg-to-webp",
  "name": "JPG a WebP",
  "shortDescription": "JPG a WebP: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "JPG a WebP: procesa y transforma imágenes con vista previa y exportación directa.",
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
  "operationId": "jpg-to-webp",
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
    "jpg",
    "to",
    "webp",
    "jpg to webp",
    "images"
  ]
};

export const JPG_TO_WEBP_MANIFEST: FeatureManifest = {
  id: 'jpg-to-webp',
  title: "JPG a WebP",
  shortDescription: "JPG a WebP: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/jpg-to-webp',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./jpg-to-webp.component').then((m) => m.JpgToWebpComponent),
};

export const JPG_TO_WEBP_FEATURE: FeatureEntry = {
  definition: JPG_TO_WEBP_DEFINITION,
  manifest: JPG_TO_WEBP_MANIFEST,
};
