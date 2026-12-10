import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const AVIF_TO_PNG_DEFINITION: ToolDefinition = {
  "id": "avif-to-png",
  "name": "AVIF to PNG",
  "shortDescription": "Image AVIF to PNG Convert AVIF images to PNG, one or many",
  "description": "Image AVIF to PNG Convert AVIF images to PNG, one or many",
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
  "operationId": "avif-to-png",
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
    "avif",
    "to",
    "png",
    "avif to png",
    "images"
  ]
};

export const AVIF_TO_PNG_MANIFEST: FeatureManifest = {
  id: 'avif-to-png',
  title: "AVIF to PNG",
  shortDescription: "Image AVIF to PNG Convert AVIF images to PNG, one or many",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/avif-to-png',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./avif-to-png.component').then((m) => m.AvifToPngComponent),
};

export const AVIF_TO_PNG_FEATURE: FeatureEntry = {
  definition: AVIF_TO_PNG_DEFINITION,
  manifest: AVIF_TO_PNG_MANIFEST,
};
