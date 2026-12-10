import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const BMP_TO_PNG_DEFINITION: ToolDefinition = {
  "id": "bmp-to-png",
  "name": "BMP a PNG",
  "shortDescription": "BMP a PNG: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "BMP a PNG: procesa y transforma imágenes con vista previa y exportación directa.",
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
  "operationId": "bmp-to-png",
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
    "bmp",
    "to",
    "png",
    "bmp to png",
    "images"
  ]
};

export const BMP_TO_PNG_MANIFEST: FeatureManifest = {
  id: 'bmp-to-png',
  title: "BMP a PNG",
  shortDescription: "BMP a PNG: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/bmp-to-png',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./bmp-to-png.component').then((m) => m.BmpToPngComponent),
};

export const BMP_TO_PNG_FEATURE: FeatureEntry = {
  definition: BMP_TO_PNG_DEFINITION,
  manifest: BMP_TO_PNG_MANIFEST,
};
