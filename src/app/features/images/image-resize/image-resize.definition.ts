import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const IMAGE_RESIZE_DEFINITION: ToolDefinition = {
  "id": "image-resize",
  "name": "Redimensionar imagen",
  "shortDescription": "Cambia el ancho y alto exactos manteniendo o ajustando la proporción.",
  "description": "Cambia el ancho y alto exactos manteniendo o ajustando la proporción.",
  "category": "images",
  "icon": "fx-image",
  "inputFormats": [
    "jpg",
    "png",
    "webp"
  ],
  "acceptAttribute": ".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp",
  "outputFormats": [
    "png",
    "jpg",
    "webp"
  ],
  "minFiles": 1,
  "maxFiles": 30,
  "engineId": "native-canvas",
  "operationId": "resize",
  "operationType": "transform",
  "fidelity": "lossy",
  "limitations": [
    "Ampliar imágenes pequeñas puede suavizar detalles finos."
  ],
  "requiredCapabilities": [],
  "offlineCapable": true,
  "supportsBatch": true,
  "supportsCancel": true,
  "supportsRealProgress": true,
  "availability": "available",
  "parameters": [
    {
      "key": "width",
      "label": "Ancho objetivo (px, 0 = automático)",
      "type": "number",
      "defaultValue": 1280,
      "min": 0,
      "max": 12000,
      "step": 10
    },
    {
      "key": "height",
      "label": "Alto objetivo (px, 0 = automático)",
      "type": "number",
      "defaultValue": 0,
      "min": 0,
      "max": 12000,
      "step": 10
    },
    {
      "key": "scalePercent",
      "label": "Escala porcentual (si ancho y alto = 0)",
      "type": "range",
      "defaultValue": 100,
      "min": 10,
      "max": 200,
      "step": 5,
      "unit": "%"
    },
    {
      "key": "keepAspectRatio",
      "label": "Mantener relación de aspecto",
      "type": "boolean",
      "defaultValue": true
    },
    {
      "key": "targetFormat",
      "label": "Formato de salida",
      "type": "select",
      "defaultValue": "keep",
      "options": [
        {
          "value": "keep",
          "label": "Conservar formato original"
        },
        {
          "value": "webp",
          "label": "WebP"
        },
        {
          "value": "jpg",
          "label": "JPG"
        },
        {
          "value": "png",
          "label": "PNG"
        }
      ]
    },
    {
      "key": "quality",
      "label": "Calidad",
      "type": "range",
      "defaultValue": 90,
      "min": 20,
      "max": 100,
      "step": 1,
      "unit": "%"
    }
  ],
  "keywords": [
    "redimensionar imágenes",
    "redimensionar",
    "resize",
    "tamano",
    "resolucion",
    "ancho",
    "alto",
    "porcentaje",
    "imagen"
  ]
};

export const IMAGE_RESIZE_MANIFEST: FeatureManifest = {
  id: 'image-resize',
  title: "Redimensionar imagen",
  shortDescription: "Cambia el ancho y alto exactos manteniendo o ajustando la proporción.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/image-resize',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./image-resize.component').then((m) => m.ImageResizeComponent),
};

export const IMAGE_RESIZE_FEATURE: FeatureEntry = {
  definition: IMAGE_RESIZE_DEFINITION,
  manifest: IMAGE_RESIZE_MANIFEST,
};
