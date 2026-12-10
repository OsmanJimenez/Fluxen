import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const CODE_TO_IMAGE_DEFINITION: ToolDefinition = {
  "id": "code-to-image",
  "name": "Code to Image",
  "shortDescription": "Text Code to Image Beautiful highlighted code screenshots for slides and posts",
  "description": "Text Code to Image Beautiful highlighted code screenshots for slides and posts",
  "category": "developer",
  "icon": "fx-dev",
  "archetype": "generator",
  "inputFormats": [
    "text"
  ],
  "acceptAttribute": "*/*",
  "outputFormats": [
    "text"
  ],
  "minFiles": 0,
  "maxFiles": 1,
  "engineId": "design-social",
  "operationId": "code-to-image",
  "operationType": "generate",
  "fidelity": "lossless",
  "limitations": [
    "Procesamiento 100 % local en tu dispositivo."
  ],
  "requiredCapabilities": [],
  "offlineCapable": true,
  "requiresExternalNetwork": false,
  "supportsBatch": false,
  "supportsCancel": true,
  "supportsRealProgress": false,
  "supportsPreview": true,
  "supportsPipeline": false,
  "availability": "available",
  "parameters": [],
  "keywords": [
    "code",
    "to",
    "image",
    "code to image",
    "developer"
  ]
};

export const CODE_TO_IMAGE_MANIFEST: FeatureManifest = {
  id: 'code-to-image',
  title: "Code to Image",
  shortDescription: "Text Code to Image Beautiful highlighted code screenshots for slides and posts",
  category: 'developer',
  experienceKind: 'generator',
  route: 'tool/code-to-image',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./code-to-image.component').then((m) => m.CodeToImageComponent),
};

export const CODE_TO_IMAGE_FEATURE: FeatureEntry = {
  definition: CODE_TO_IMAGE_DEFINITION,
  manifest: CODE_TO_IMAGE_MANIFEST,
};
