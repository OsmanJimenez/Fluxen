import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const UUID_GENERATOR_DEFINITION: ToolDefinition = {
  "id": "uuid-generator",
  "name": "UUID Generator",
  "shortDescription": "UUID Generator 100% local en tu navegador sin subir datos a servidores.",
  "description": "UUID Generator 100% local en tu navegador sin subir datos a servidores.",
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
  "operationId": "uuid-generator",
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
    "uuid",
    "generator",
    "uuid generator",
    "developer"
  ]
};

export const UUID_GENERATOR_MANIFEST: FeatureManifest = {
  id: 'uuid-generator',
  title: "UUID Generator",
  shortDescription: "UUID Generator 100% local en tu navegador sin subir datos a servidores.",
  category: 'developer',
  experienceKind: 'generator',
  route: 'tool/uuid-generator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./uuid-generator.component').then((m) => m.UuidGeneratorComponent),
};

export const UUID_GENERATOR_FEATURE: FeatureEntry = {
  definition: UUID_GENERATOR_DEFINITION,
  manifest: UUID_GENERATOR_MANIFEST,
};
