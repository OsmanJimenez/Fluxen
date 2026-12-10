import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const POSTERIZE_IMAGE_DEFINITION: ToolDefinition = {
  "id": "posterize-image",
  "name": "Posterize Imagen",
  "shortDescription": "Posterize Imagen: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "Posterize Imagen: procesa y transforma imágenes con vista previa y exportación directa.",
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
  "operationId": "posterize-image",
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
      "key": "levels",
      "label": "Niveles de color",
      "type": "range",
      "defaultValue": 4,
      "min": 2,
      "max": 16,
      "step": 1
    }
  ],
  "keywords": [
    "posterize",
    "image",
    "posterize image",
    "images"
  ]
};

export const POSTERIZE_IMAGE_MANIFEST: FeatureManifest = {
  id: 'posterize-image',
  title: "Posterize Imagen",
  shortDescription: "Posterize Imagen: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/posterize-image',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./posterize-image.component').then((m) => m.PosterizeImageComponent),
};

export const POSTERIZE_IMAGE_FEATURE: FeatureEntry = {
  definition: POSTERIZE_IMAGE_DEFINITION,
  manifest: POSTERIZE_IMAGE_MANIFEST,
};
