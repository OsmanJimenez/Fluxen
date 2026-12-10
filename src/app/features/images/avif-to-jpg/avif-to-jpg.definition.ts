import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const AVIF_TO_JPG_DEFINITION: ToolDefinition = {
  "id": "avif-to-jpg",
  "name": "AVIF a JPG",
  "shortDescription": "AVIF a JPG: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "AVIF a JPG: procesa y transforma imágenes con vista previa y exportación directa.",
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
  "operationId": "avif-to-jpg",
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
    "jpg",
    "avif to jpg",
    "images"
  ]
};

export const AVIF_TO_JPG_MANIFEST: FeatureManifest = {
  id: 'avif-to-jpg',
  title: "AVIF a JPG",
  shortDescription: "AVIF a JPG: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/avif-to-jpg',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./avif-to-jpg.component').then((m) => m.AvifToJpgComponent),
};

export const AVIF_TO_JPG_FEATURE: FeatureEntry = {
  definition: AVIF_TO_JPG_DEFINITION,
  manifest: AVIF_TO_JPG_MANIFEST,
};
