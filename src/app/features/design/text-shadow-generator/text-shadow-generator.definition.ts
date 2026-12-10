import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const TEXT_SHADOW_GENERATOR_DEFINITION: ToolDefinition = {
  "id": "text-shadow-generator",
  "name": "Text Shadow Generator",
  "shortDescription": "Text Shadow Generator Layered, 3D and neo-brutal text shadows",
  "description": "Text Shadow Generator Layered, 3D and neo-brutal text shadows",
  "category": "design",
  "icon": "fx-design",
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
  "operationId": "text-shadow-generator",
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
    "text",
    "shadow",
    "generator",
    "text shadow generator",
    "design"
  ]
};

export const TEXT_SHADOW_GENERATOR_MANIFEST: FeatureManifest = {
  id: 'text-shadow-generator',
  title: "Text Shadow Generator",
  shortDescription: "Text Shadow Generator Layered, 3D and neo-brutal text shadows",
  category: 'design',
  experienceKind: 'generator',
  route: 'tool/text-shadow-generator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./text-shadow-generator.component').then((m) => m.TextShadowGeneratorComponent),
};

export const TEXT_SHADOW_GENERATOR_FEATURE: FeatureEntry = {
  definition: TEXT_SHADOW_GENERATOR_DEFINITION,
  manifest: TEXT_SHADOW_GENERATOR_MANIFEST,
};
