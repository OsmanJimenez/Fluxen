import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const IMAGE_COMPRESS_DEFINITION: ToolDefinition = {
  "id": "image-compress",
  "name": "Comprimir imágenes",
  "shortDescription": "Reduce el peso de imágenes con comparación visual antes y después.",
  "description": "Optimiza una o varias imágenes ajustando calidad, formato y lado máximo con deslizador visual comparativo.",
  "category": "images",
  "icon": "fx-image",
  "inputFormats": [
    "jpg",
    "png",
    "webp"
  ],
  "acceptAttribute": ".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp",
  "outputFormats": [
    "webp",
    "jpg",
    "png"
  ],
  "minFiles": 1,
  "maxFiles": 30,
  "engineId": "native-canvas",
  "operationId": "compress",
  "operationType": "compress",
  "fidelity": "lossy",
  "limitations": [
    "Para PNG fotográficos, exportar a WebP o JPG logra mayor reducción de tamaño."
  ],
  "requiredCapabilities": [],
  "offlineCapable": true,
  "supportsBatch": true,
  "supportsCancel": true,
  "supportsRealProgress": true,
  "availability": "available",
  "featured": true,
  "parameters": [
    {
      "key": "quality",
      "label": "Calidad de compresión",
      "type": "range",
      "defaultValue": 75,
      "min": 15,
      "max": 98,
      "step": 1,
      "unit": "%"
    },
    {
      "key": "outputFormat",
      "label": "Formato de salida",
      "type": "select",
      "defaultValue": "auto",
      "options": [
        {
          "value": "auto",
          "label": "Automático (mismo o WebP para PNG)"
        },
        {
          "value": "webp",
          "label": "WebP (mejor compresión)"
        },
        {
          "value": "jpg",
          "label": "JPG"
        }
      ]
    },
    {
      "key": "maxDimension",
      "label": "Lado máximo opcional (px, 0 = original)",
      "type": "number",
      "defaultValue": 0,
      "min": 0,
      "max": 12000,
      "step": 100
    }
  ],
  "keywords": [
    "comprimir",
    "reducir",
    "peso",
    "optimizar",
    "tinypng",
    "squoosh",
    "imagen"
  ]
};

export const IMAGE_COMPRESS_MANIFEST: FeatureManifest = {
  id: 'image-compress',
  title: "Comprimir imágenes",
  shortDescription: "Reduce el peso de imágenes con comparación visual antes y después.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/image-compress',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./image-compress.component').then((m) => m.ImageCompressComponent),
};

export const IMAGE_COMPRESS_FEATURE: FeatureEntry = {
  definition: IMAGE_COMPRESS_DEFINITION,
  manifest: IMAGE_COMPRESS_MANIFEST,
};
