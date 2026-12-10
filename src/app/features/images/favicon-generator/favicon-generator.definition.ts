import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const FAVICON_GENERATOR_DEFINITION: ToolDefinition = {
  "id": "favicon-generator",
  "name": "Generador de favicons",
  "shortDescription": "Crea iconos en múltiples tamaños (16–512 px) listos para web y PWA.",
  "description": "Crea iconos en múltiples tamaños (16–512 px) listos para web y PWA.",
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
  "operationId": "favicon-generator",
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
    "favicon",
    "generator",
    "favicon generator",
    "images"
  ]
};

export const FAVICON_GENERATOR_MANIFEST: FeatureManifest = {
  id: 'favicon-generator',
  title: "Generador de favicons",
  shortDescription: "Crea iconos en múltiples tamaños (16–512 px) listos para web y PWA.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/favicon-generator',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./favicon-generator.component').then((m) => m.FaviconGeneratorComponent),
};

export const FAVICON_GENERATOR_FEATURE: FeatureEntry = {
  definition: FAVICON_GENERATOR_DEFINITION,
  manifest: FAVICON_GENERATOR_MANIFEST,
};
