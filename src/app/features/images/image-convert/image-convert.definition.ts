import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const IMAGE_CONVERT_DEFINITION: ToolDefinition = {
  "id": "image-convert",
  "name": "Convertir imágenes",
  "shortDescription": "Conversor universal PNG, JPG y WebP con calidad, fondo y redimensionamiento en una sola pasada.",
  "description": "Detecta el formato original automáticamente y convierte a WebP, JPG o PNG con comparación visual antes/después.",
  "category": "images",
  "icon": "fx-image",
  "inputFormats": [
    "png",
    "jpg",
    "webp"
  ],
  "acceptAttribute": ".png,.jpg,.jpeg,.webp,image/png,image/jpeg,image/webp",
  "outputFormats": [
    "webp",
    "jpg",
    "png"
  ],
  "minFiles": 1,
  "maxFiles": 30,
  "engineId": "native-canvas",
  "operationId": "convert-universal",
  "operationType": "convert",
  "fidelity": "lossy",
  "limitations": [
    "JPG no admite transparencia; las zonas transparentes se rellenan con el color elegido.",
    "Los metadatos EXIF no se copian al recodificar con Canvas."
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
      "key": "targetFormat",
      "label": "Formato de salida",
      "type": "select",
      "defaultValue": "webp",
      "options": [
        {
          "value": "webp",
          "label": "WebP (moderno y ligero)"
        },
        {
          "value": "jpg",
          "label": "JPG (fotográfico)"
        },
        {
          "value": "png",
          "label": "PNG (sin pérdida adicional)"
        }
      ]
    },
    {
      "key": "quality",
      "label": "Calidad (WebP / JPG)",
      "type": "range",
      "defaultValue": 85,
      "min": 15,
      "max": 100,
      "step": 1,
      "unit": "%"
    },
    {
      "key": "backgroundColor",
      "label": "Fondo para transparencia (solo JPG)",
      "type": "select",
      "defaultValue": "#ffffff",
      "options": [
        {
          "value": "#ffffff",
          "label": "Blanco (#FFFFFF)"
        },
        {
          "value": "#000000",
          "label": "Negro (#000000)"
        },
        {
          "value": "#f1f5f9",
          "label": "Gris claro (#F1F5F9)"
        }
      ]
    },
    {
      "key": "width",
      "label": "Ancho opcional (px, 0 = original)",
      "type": "number",
      "defaultValue": 0,
      "min": 0,
      "max": 12000,
      "step": 10
    },
    {
      "key": "height",
      "label": "Alto opcional (px, 0 = original)",
      "type": "number",
      "defaultValue": 0,
      "min": 0,
      "max": 12000,
      "step": 10
    },
    {
      "key": "keepAspectRatio",
      "label": "Mantener relación de aspecto",
      "type": "boolean",
      "defaultValue": true
    }
  ],
  "keywords": [
    "convertir",
    "imagen",
    "png",
    "jpg",
    "jpeg",
    "webp",
    "png a jpg",
    "jpg a png",
    "jpg a webp",
    "webp a png"
  ]
};

export const IMAGE_CONVERT_MANIFEST: FeatureManifest = {
  id: 'image-convert',
  title: "Convertir imágenes",
  shortDescription: "Conversor universal PNG, JPG y WebP con calidad, fondo y redimensionamiento en una sola pasada.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/image-convert',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./image-convert.component').then((m) => m.ImageConvertComponent),
};

export const IMAGE_CONVERT_FEATURE: FeatureEntry = {
  definition: IMAGE_CONVERT_DEFINITION,
  manifest: IMAGE_CONVERT_MANIFEST,
};
