import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const ADD_CAPTION_DEFINITION: ToolDefinition = {
  "id": "add-caption",
  "name": "Añadir Caption a Imagen",
  "shortDescription": "Añadir Caption a Imagen: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "Añadir Caption a Imagen: procesa y transforma imágenes con vista previa y exportación directa.",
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
  "operationId": "add-caption",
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
  "parameters": [],
  "keywords": [
    "add",
    "caption",
    "add caption to image",
    "images"
  ]
};

export const ADD_CAPTION_MANIFEST: FeatureManifest = {
  id: 'add-caption',
  title: "Añadir Caption a Imagen",
  shortDescription: "Añadir Caption a Imagen: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/add-caption',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./add-caption.component').then((m) => m.AddCaptionComponent),
};

export const ADD_CAPTION_FEATURE: FeatureEntry = {
  definition: ADD_CAPTION_DEFINITION,
  manifest: ADD_CAPTION_MANIFEST,
};
