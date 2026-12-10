import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const NANOID_GENERATOR_DEFINITION: ToolDefinition = {
  "id": "nanoid-generator",
  "name": "Nano ID Generator",
  "shortDescription": "Nano ID Generator Short, URL-safe random IDs with custom alphabets",
  "description": "Nano ID Generator Short, URL-safe random IDs with custom alphabets",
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
  "engineId": "dev-text",
  "operationId": "nanoid-generator",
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
    "nanoid",
    "generator",
    "nano id generator",
    "developer"
  ]
};

export const NANOID_GENERATOR_MANIFEST: FeatureManifest = {
  id: 'nanoid-generator',
  title: "Nano ID Generator",
  shortDescription: "Nano ID Generator Short, URL-safe random IDs with custom alphabets",
  category: 'developer',
  experienceKind: 'generator',
  route: 'tool/nanoid-generator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./nanoid-generator.component').then((m) => m.NanoidGeneratorComponent),
};

export const NANOID_GENERATOR_FEATURE: FeatureEntry = {
  definition: NANOID_GENERATOR_DEFINITION,
  manifest: NANOID_GENERATOR_MANIFEST,
};
