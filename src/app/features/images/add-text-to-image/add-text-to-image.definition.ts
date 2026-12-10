import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const ADD_TEXT_TO_IMAGE_DEFINITION: ToolDefinition = {
  "id": "add-text-to-image",
  "name": "Añadir Texto a Imagen",
  "shortDescription": "Añadir Texto a Imagen: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "Añadir Texto a Imagen: procesa y transforma imágenes con vista previa y exportación directa.",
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
  "operationId": "add-text-to-image",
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
      "key": "text",
      "label": "Texto a insertar",
      "type": "text",
      "defaultValue": "Fluxen Studio"
    }
  ],
  "keywords": [
    "add",
    "text",
    "to",
    "image",
    "add text to image",
    "images"
  ]
};

export const ADD_TEXT_TO_IMAGE_MANIFEST: FeatureManifest = {
  id: 'add-text-to-image',
  title: "Añadir Texto a Imagen",
  shortDescription: "Añadir Texto a Imagen: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/add-text-to-image',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./add-text-to-image.component').then((m) => m.AddTextToImageComponent),
};

export const ADD_TEXT_TO_IMAGE_FEATURE: FeatureEntry = {
  definition: ADD_TEXT_TO_IMAGE_DEFINITION,
  manifest: ADD_TEXT_TO_IMAGE_MANIFEST,
};
