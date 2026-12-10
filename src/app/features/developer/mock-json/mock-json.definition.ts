import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const MOCK_JSON_DEFINITION: ToolDefinition = {
  "id": "mock-json",
  "name": "Mock JSON Generator",
  "shortDescription": "Mock JSON Generator Synthetic JSON records from a schema",
  "description": "Mock JSON Generator Synthetic JSON records from a schema",
  "category": "developer",
  "icon": "fx-dev",
  "archetype": "text-transform",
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
  "operationId": "mock-json",
  "operationType": "transform",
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
  "supportsPipeline": true,
  "availability": "available",
  "parameters": [],
  "keywords": [
    "mock",
    "json",
    "mock json generator",
    "developer"
  ],
  "sampleInput": "{\n  \"proyecto\": \"Fluxen\",\n  \"version\": \"1.0.0\",\n  \"local\": true,\n  \"herramientas\": 551\n}"
};

export const MOCK_JSON_MANIFEST: FeatureManifest = {
  id: 'mock-json',
  title: "Mock JSON Generator",
  shortDescription: "Mock JSON Generator Synthetic JSON records from a schema",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/mock-json',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./mock-json.component').then((m) => m.MockJsonComponent),
};

export const MOCK_JSON_FEATURE: FeatureEntry = {
  definition: MOCK_JSON_DEFINITION,
  manifest: MOCK_JSON_MANIFEST,
};
