import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const VIGNETTE_EFFECT_DEFINITION: ToolDefinition = {
  "id": "vignette-effect",
  "name": "Vignette",
  "shortDescription": "Image Vignette Darken the edges to focus attention",
  "description": "Image Vignette Darken the edges to focus attention",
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
  "operationId": "vignette-effect",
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
      "key": "intensity",
      "label": "Intensidad de viñeta",
      "type": "range",
      "defaultValue": 65,
      "min": 10,
      "max": 100,
      "step": 5,
      "unit": "%"
    }
  ],
  "keywords": [
    "vignette",
    "effect",
    "vignette",
    "images"
  ]
};

export const VIGNETTE_EFFECT_MANIFEST: FeatureManifest = {
  id: 'vignette-effect',
  title: "Vignette",
  shortDescription: "Image Vignette Darken the edges to focus attention",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/vignette-effect',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./vignette-effect.component').then((m) => m.VignetteEffectComponent),
};

export const VIGNETTE_EFFECT_FEATURE: FeatureEntry = {
  definition: VIGNETTE_EFFECT_DEFINITION,
  manifest: VIGNETTE_EFFECT_MANIFEST,
};
