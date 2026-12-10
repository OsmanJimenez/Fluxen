import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const IMAGE_CROP_DEFINITION: ToolDefinition = {
  "id": "image-crop",
  "name": "Recortar imagen",
  "shortDescription": "Selecciona visualmente y conserva únicamente la región deseada.",
  "description": "Selecciona visualmente y conserva únicamente la región deseada.",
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
  "operationId": "image-crop",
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
      "label": "Ancho de recorte (%)",
      "type": "range",
      "defaultValue": 80,
      "min": 10,
      "max": 100,
      "step": 1,
      "unit": "%"
    },
    {
      "key": "cropHeight",
      "label": "Alto de recorte (%)",
      "type": "range",
      "defaultValue": 80,
      "min": 10,
      "max": 100,
      "step": 1,
      "unit": "%"
    }
  ],
  "keywords": [
    "image",
    "crop",
    "image cropper",
    "images"
  ]
};

export const IMAGE_CROP_MANIFEST: FeatureManifest = {
  id: 'image-crop',
  title: "Recortar imagen",
  shortDescription: "Selecciona visualmente y conserva únicamente la región deseada.",
  category: 'images',
  experienceKind: 'editor',
  route: 'tool/image-crop',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./image-crop.component').then((m) => m.ImageCropComponent),
};

export const IMAGE_CROP_FEATURE: FeatureEntry = {
  definition: IMAGE_CROP_DEFINITION,
  manifest: IMAGE_CROP_MANIFEST,
};
