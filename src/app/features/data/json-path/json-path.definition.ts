import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const JSON_PATH_DEFINITION: ToolDefinition = {
  "id": "json-path",
  "name": "JSONPath Tester",
  "shortDescription": "JSON JSONPath Tester Query JSON with $.store.book[*].title and filters",
  "description": "JSON JSONPath Tester Query JSON with $.store.book[*].title and filters",
  "category": "data",
  "icon": "fx-data",
  "archetype": "text-transform",
  "inputFormats": [
    "text"
  ],
  "acceptAttribute": ".csv,.tsv,.json,.txt",
  "outputFormats": [
    "text"
  ],
  "minFiles": 0,
  "maxFiles": 1,
  "engineId": "dev-text",
  "operationId": "json-path",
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
    "json",
    "path",
    "jsonpath tester",
    "data"
  ],
  "sampleInput": "{\n  \"proyecto\": \"Fluxen\",\n  \"version\": \"1.0.0\",\n  \"local\": true,\n  \"herramientas\": 551\n}"
};

export const JSON_PATH_MANIFEST: FeatureManifest = {
  id: 'json-path',
  title: "JSONPath Tester",
  shortDescription: "JSON JSONPath Tester Query JSON with $.store.book[*].title and filters",
  category: 'data',
  experienceKind: 'transformer',
  route: 'tool/json-path',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./json-path.component').then((m) => m.JsonPathComponent),
};

export const JSON_PATH_FEATURE: FeatureEntry = {
  definition: JSON_PATH_DEFINITION,
  manifest: JSON_PATH_MANIFEST,
};
