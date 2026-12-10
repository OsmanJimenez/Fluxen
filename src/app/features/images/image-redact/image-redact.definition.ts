import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const IMAGE_REDACT_DEFINITION: ToolDefinition = {
  "id": "image-redact",
  "name": "Blur & Redact",
  "shortDescription": "Blur & Redact: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "Blur & Redact: procesa y transforma imágenes con vista previa y exportación directa.",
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
  "operationId": "image-redact",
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
      "key": "pixelSize",
      "label": "Intensidad de censura irreversible",
      "type": "range",
      "defaultValue": 18,
      "min": 8,
      "max": 64,
      "step": 2,
      "unit": "px"
    }
  ],
  "keywords": [
    "image",
    "redact",
    "blur & redact",
    "images"
  ]
};

export const IMAGE_REDACT_MANIFEST: FeatureManifest = {
  id: 'image-redact',
  title: "Blur & Redact",
  shortDescription: "Blur & Redact: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/image-redact',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./image-redact.component').then((m) => m.ImageRedactComponent),
};

export const IMAGE_REDACT_FEATURE: FeatureEntry = {
  definition: IMAGE_REDACT_DEFINITION,
  manifest: IMAGE_REDACT_MANIFEST,
};
