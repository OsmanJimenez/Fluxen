import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const GREEN_SCREEN_REMOVER_DEFINITION: ToolDefinition = {
  "id": "green-screen-remover",
  "name": "Green Pantalla Eliminador",
  "shortDescription": "Green Pantalla Eliminador: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "Green Pantalla Eliminador: procesa y transforma imágenes con vista previa y exportación directa.",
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
  "operationId": "green-screen-remover",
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
      "label": "Tolerancia chroma verde",
      "type": "range",
      "defaultValue": 45,
      "min": 10,
      "max": 140,
      "step": 5
    }
  ],
  "keywords": [
    "green",
    "screen",
    "remover",
    "green screen remover",
    "images"
  ]
};

export const GREEN_SCREEN_REMOVER_MANIFEST: FeatureManifest = {
  id: 'green-screen-remover',
  title: "Green Pantalla Eliminador",
  shortDescription: "Green Pantalla Eliminador: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/green-screen-remover',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./green-screen-remover.component').then((m) => m.GreenScreenRemoverComponent),
};

export const GREEN_SCREEN_REMOVER_FEATURE: FeatureEntry = {
  definition: GREEN_SCREEN_REMOVER_DEFINITION,
  manifest: GREEN_SCREEN_REMOVER_MANIFEST,
};
