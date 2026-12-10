import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const IMAGE_SPLIT_DEFINITION: ToolDefinition = {
  "id": "image-split",
  "name": "Imagen Divisor",
  "shortDescription": "Imagen Divisor: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "Imagen Divisor: procesa y transforma imágenes con vista previa y exportación directa.",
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
  "operationId": "image-split",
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
      "key": "rows",
      "label": "Filas",
      "type": "number",
      "defaultValue": 2,
      "min": 1,
      "max": 6
    },
    {
      "key": "columns",
      "label": "Columnas",
      "type": "number",
      "defaultValue": 2,
      "min": 1,
      "max": 6
    }
  ],
  "keywords": [
    "image",
    "split",
    "image splitter",
    "images"
  ]
};

export const IMAGE_SPLIT_MANIFEST: FeatureManifest = {
  id: 'image-split',
  title: "Imagen Divisor",
  shortDescription: "Imagen Divisor: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/image-split',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./image-split.component').then((m) => m.ImageSplitComponent),
};

export const IMAGE_SPLIT_FEATURE: FeatureEntry = {
  definition: IMAGE_SPLIT_DEFINITION,
  manifest: IMAGE_SPLIT_MANIFEST,
};
