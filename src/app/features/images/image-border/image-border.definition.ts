import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const IMAGE_BORDER_DEFINITION: ToolDefinition = {
  "id": "image-border",
  "name": "Añadir Borde & Fotograma",
  "shortDescription": "Añadir Borde & Fotograma: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "Añadir Borde & Fotograma: procesa y transforma imágenes con vista previa y exportación directa.",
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
  "operationId": "image-border",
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
      "key": "borderWidth",
      "label": "Grosor del borde (px)",
      "type": "range",
      "defaultValue": 20,
      "min": 2,
      "max": 100,
      "step": 2,
      "unit": "px"
    },
    {
      "key": "borderColor",
      "label": "Color del borde",
      "type": "text",
      "defaultValue": "#ffffff"
    }
  ],
  "keywords": [
    "image",
    "border",
    "add border & frame",
    "images"
  ]
};

export const IMAGE_BORDER_MANIFEST: FeatureManifest = {
  id: 'image-border',
  title: "Añadir Borde & Fotograma",
  shortDescription: "Añadir Borde & Fotograma: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/image-border',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./image-border.component').then((m) => m.ImageBorderComponent),
};

export const IMAGE_BORDER_FEATURE: FeatureEntry = {
  definition: IMAGE_BORDER_DEFINITION,
  manifest: IMAGE_BORDER_MANIFEST,
};
