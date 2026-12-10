import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const NEO_BRUTALISM_GENERATOR_DEFINITION: ToolDefinition = {
  "id": "neo-brutalism-generator",
  "name": "Neo-Brutalism Generator",
  "shortDescription": "Neo-Brutalism Generator Thick borders, hard shadows and tactile states",
  "description": "Neo-Brutalism Generator Thick borders, hard shadows and tactile states",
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
  "operationId": "neo-brutalism-generator",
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
    "neo",
    "brutalism",
    "generator",
    "neo-brutalism generator",
    "design"
  ]
};

export const NEO_BRUTALISM_GENERATOR_MANIFEST: FeatureManifest = {
  id: 'neo-brutalism-generator',
  title: "Neo-Brutalism Generator",
  shortDescription: "Neo-Brutalism Generator Thick borders, hard shadows and tactile states",
  category: 'design',
  experienceKind: 'generator',
  route: 'tool/neo-brutalism-generator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./neo-brutalism-generator.component').then((m) => m.NeoBrutalismGeneratorComponent),
};

export const NEO_BRUTALISM_GENERATOR_FEATURE: FeatureEntry = {
  definition: NEO_BRUTALISM_GENERATOR_DEFINITION,
  manifest: NEO_BRUTALISM_GENERATOR_MANIFEST,
};
