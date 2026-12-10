import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const DUOTONE_GENERATOR_DEFINITION: ToolDefinition = {
  "id": "duotone-generator",
  "name": "Duotone Effect",
  "shortDescription": "Map shadows and highlights to two colors",
  "description": "Map shadows and highlights to two colors",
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
  "operationId": "duotone-generator",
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
    "duotone",
    "generator",
    "duotone effect",
    "images"
  ]
};

export const DUOTONE_GENERATOR_MANIFEST: FeatureManifest = {
  id: 'duotone-generator',
  title: "Duotone Effect",
  shortDescription: "Map shadows and highlights to two colors",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/duotone-generator',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./duotone-generator.component').then((m) => m.DuotoneGeneratorComponent),
};

export const DUOTONE_GENERATOR_FEATURE: FeatureEntry = {
  definition: DUOTONE_GENERATOR_DEFINITION,
  manifest: DUOTONE_GENERATOR_MANIFEST,
};
