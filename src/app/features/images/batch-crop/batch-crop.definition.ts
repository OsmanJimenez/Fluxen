import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const BATCH_CROP_DEFINITION: ToolDefinition = {
  "id": "batch-crop",
  "name": "Batch Recortar a Razones",
  "shortDescription": "Batch Recortar a Razones: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "Batch Recortar a Razones: procesa y transforma imágenes con vista previa y exportación directa.",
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
  "operationId": "batch-crop",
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
      "key": "cropX",
      "label": "Inicio X (%)",
      "type": "range",
      "defaultValue": 10,
      "min": 0,
      "max": 85,
      "step": 1,
      "unit": "%"
    },
    {
      "key": "cropY",
      "label": "Inicio Y (%)",
      "type": "range",
      "defaultValue": 10,
      "min": 0,
      "max": 85,
      "step": 1,
      "unit": "%"
    },
    {
      "key": "cropWidth",
      "label": "Ancho (%)",
      "type": "range",
      "defaultValue": 80,
      "min": 10,
      "max": 100,
      "step": 1,
      "unit": "%"
    },
    {
      "key": "cropHeight",
      "label": "Alto (%)",
      "type": "range",
      "defaultValue": 80,
      "min": 10,
      "max": 100,
      "step": 1,
      "unit": "%"
    }
  ],
  "keywords": [
    "batch",
    "crop",
    "batch crop to ratio",
    "images"
  ]
};

export const BATCH_CROP_MANIFEST: FeatureManifest = {
  id: 'batch-crop',
  title: "Batch Recortar a Razones",
  shortDescription: "Batch Recortar a Razones: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/batch-crop',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./batch-crop.component').then((m) => m.BatchCropComponent),
};

export const BATCH_CROP_FEATURE: FeatureEntry = {
  definition: BATCH_CROP_DEFINITION,
  manifest: BATCH_CROP_MANIFEST,
};
