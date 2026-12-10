import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const REMOVE_WHITE_BACKGROUND_DEFINITION: ToolDefinition = {
  "id": "remove-white-background",
  "name": "Eliminar White Fondo",
  "shortDescription": "Eliminar White Fondo: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "Eliminar White Fondo: procesa y transforma imágenes con vista previa y exportación directa.",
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
  "operationId": "remove-white-background",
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
      "key": "tolerance",
      "label": "Tolerancia al blanco",
      "type": "range",
      "defaultValue": 38,
      "min": 5,
      "max": 140,
      "step": 5
    }
  ],
  "keywords": [
    "remove",
    "white",
    "background",
    "remove white background",
    "images"
  ]
};

export const REMOVE_WHITE_BACKGROUND_MANIFEST: FeatureManifest = {
  id: 'remove-white-background',
  title: "Eliminar White Fondo",
  shortDescription: "Eliminar White Fondo: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/remove-white-background',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./remove-white-background.component').then((m) => m.RemoveWhiteBackgroundComponent),
};

export const REMOVE_WHITE_BACKGROUND_FEATURE: FeatureEntry = {
  definition: REMOVE_WHITE_BACKGROUND_DEFINITION,
  manifest: REMOVE_WHITE_BACKGROUND_MANIFEST,
};
