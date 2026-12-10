import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const BATCH_ROTATE_DEFINITION: ToolDefinition = {
  "id": "batch-rotate",
  "name": "Batch Rotar",
  "shortDescription": "Batch Rotar: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "Batch Rotar: procesa y transforma imágenes con vista previa y exportación directa.",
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
  "operationId": "batch-rotate",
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
      "key": "angle",
      "label": "Ángulo de rotación",
      "type": "select",
      "defaultValue": "90",
      "options": [
        {
          "value": "90",
          "label": "90° derecha"
        },
        {
          "value": "180",
          "label": "180°"
        },
        {
          "value": "270",
          "label": "90° izquierda"
        }
      ]
    }
  ],
  "keywords": [
    "batch",
    "rotate",
    "batch rotate",
    "images"
  ]
};

export const BATCH_ROTATE_MANIFEST: FeatureManifest = {
  id: 'batch-rotate',
  title: "Batch Rotar",
  shortDescription: "Batch Rotar: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/batch-rotate',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./batch-rotate.component').then((m) => m.BatchRotateComponent),
};

export const BATCH_ROTATE_FEATURE: FeatureEntry = {
  definition: BATCH_ROTATE_DEFINITION,
  manifest: BATCH_ROTATE_MANIFEST,
};
