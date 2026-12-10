import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const SOLARIZE_IMAGE_DEFINITION: ToolDefinition = {
  "id": "solarize-image",
  "name": "Solarize",
  "shortDescription": "Solarize: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "Solarize: procesa y transforma imágenes con vista previa y exportación directa.",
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
  "operationId": "solarize-image",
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
      "key": "threshold",
      "label": "Umbral de solarización",
      "type": "range",
      "defaultValue": 128,
      "min": 20,
      "max": 240,
      "step": 5
    }
  ],
  "keywords": [
    "solarize",
    "image",
    "solarize",
    "images"
  ]
};

export const SOLARIZE_IMAGE_MANIFEST: FeatureManifest = {
  id: 'solarize-image',
  title: "Solarize",
  shortDescription: "Solarize: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/solarize-image',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./solarize-image.component').then((m) => m.SolarizeImageComponent),
};

export const SOLARIZE_IMAGE_FEATURE: FeatureEntry = {
  definition: SOLARIZE_IMAGE_DEFINITION,
  manifest: SOLARIZE_IMAGE_MANIFEST,
};
