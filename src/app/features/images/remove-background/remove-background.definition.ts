import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const REMOVE_BACKGROUND_DEFINITION: ToolDefinition = {
  "id": "remove-background",
  "name": "Quitar fondo de imagen",
  "shortDescription": "Elimina fondos sólidos generando transparencia PNG precisa.",
  "description": "Elimina fondos sólidos generando transparencia PNG precisa.",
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
  "operationId": "remove-background",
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
      "label": "Tolerancia de color de fondo",
      "type": "range",
      "defaultValue": 40,
      "min": 5,
      "max": 150,
      "step": 5
    }
  ],
  "keywords": [
    "remove",
    "background",
    "remove solid background",
    "images"
  ]
};

export const REMOVE_BACKGROUND_MANIFEST: FeatureManifest = {
  id: 'remove-background',
  title: "Quitar fondo de imagen",
  shortDescription: "Elimina fondos sólidos generando transparencia PNG precisa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/remove-background',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./remove-background.component').then((m) => m.RemoveBackgroundComponent),
};

export const REMOVE_BACKGROUND_FEATURE: FeatureEntry = {
  definition: REMOVE_BACKGROUND_DEFINITION,
  manifest: REMOVE_BACKGROUND_MANIFEST,
};
