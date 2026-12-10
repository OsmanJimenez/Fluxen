import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const IMAGE_VIEWER_DEFINITION: ToolDefinition = {
  "id": "image-viewer",
  "name": "Imagen Visor",
  "shortDescription": "Imagen Visor: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "Imagen Visor: procesa y transforma imágenes con vista previa y exportación directa.",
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
  "operationId": "image-viewer",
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
    "image",
    "viewer",
    "image viewer",
    "images"
  ]
};

export const IMAGE_VIEWER_MANIFEST: FeatureManifest = {
  id: 'image-viewer',
  title: "Imagen Visor",
  shortDescription: "Imagen Visor: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/image-viewer',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./image-viewer.component').then((m) => m.ImageViewerComponent),
};

export const IMAGE_VIEWER_FEATURE: FeatureEntry = {
  definition: IMAGE_VIEWER_DEFINITION,
  manifest: IMAGE_VIEWER_MANIFEST,
};
