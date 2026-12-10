import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const JSON_SORT_KEYS_DEFINITION: ToolDefinition = {
  "id": "json-sort-keys",
  "name": "JSON Ordenar Keys",
  "shortDescription": "JSON Ordenar Keys: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
  "description": "JSON Ordenar Keys: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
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
  "operationId": "json-sort-keys",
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
    "sort",
    "keys",
    "json sort keys",
    "data"
  ],
  "sampleInput": "{\n  \"proyecto\": \"Fluxen\",\n  \"version\": \"1.0.0\",\n  \"local\": true,\n  \"herramientas\": 551\n}"
};

export const JSON_SORT_KEYS_MANIFEST: FeatureManifest = {
  id: 'json-sort-keys',
  title: "JSON Ordenar Keys",
  shortDescription: "JSON Ordenar Keys: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
  category: 'data',
  experienceKind: 'transformer',
  route: 'tool/json-sort-keys',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./json-sort-keys.component').then((m) => m.JsonSortKeysComponent),
};

export const JSON_SORT_KEYS_FEATURE: FeatureEntry = {
  definition: JSON_SORT_KEYS_DEFINITION,
  manifest: JSON_SORT_KEYS_MANIFEST,
};
