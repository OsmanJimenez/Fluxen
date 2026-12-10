import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const EMBOSS_IMAGE_DEFINITION: ToolDefinition = {
  "id": "emboss-image",
  "name": "Emboss Effect",
  "shortDescription": "Emboss Effect: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "Emboss Effect: procesa y transforma imágenes con vista previa y exportación directa.",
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
  "operationId": "emboss-image",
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
    "emboss",
    "image",
    "emboss effect",
    "images"
  ]
};

export const EMBOSS_IMAGE_MANIFEST: FeatureManifest = {
  id: 'emboss-image',
  title: "Emboss Effect",
  shortDescription: "Emboss Effect: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/emboss-image',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./emboss-image.component').then((m) => m.EmbossImageComponent),
};

export const EMBOSS_IMAGE_FEATURE: FeatureEntry = {
  definition: EMBOSS_IMAGE_DEFINITION,
  manifest: EMBOSS_IMAGE_MANIFEST,
};
