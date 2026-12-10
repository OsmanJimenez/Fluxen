import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const THRESHOLD_IMAGE_DEFINITION: ToolDefinition = {
  "id": "threshold-image",
  "name": "Black & White Threshold",
  "shortDescription": "Black & White Threshold: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "Black & White Threshold: procesa y transforma imágenes con vista previa y exportación directa.",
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
  "operationId": "threshold-image",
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
      "label": "Umbral blanco/negro",
      "type": "range",
      "defaultValue": 128,
      "min": 10,
      "max": 245,
      "step": 5
    }
  ],
  "keywords": [
    "threshold",
    "image",
    "black & white threshold",
    "images"
  ]
};

export const THRESHOLD_IMAGE_MANIFEST: FeatureManifest = {
  id: 'threshold-image',
  title: "Black & White Threshold",
  shortDescription: "Black & White Threshold: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/threshold-image',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./threshold-image.component').then((m) => m.ThresholdImageComponent),
};

export const THRESHOLD_IMAGE_FEATURE: FeatureEntry = {
  definition: THRESHOLD_IMAGE_DEFINITION,
  manifest: THRESHOLD_IMAGE_MANIFEST,
};
