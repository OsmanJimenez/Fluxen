import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const JSON_TO_SQL_DEFINITION: ToolDefinition = {
  "id": "json-to-sql",
  "name": "JSON to SQL INSERT",
  "shortDescription": "JSON JSON to SQL INSERT INSERT statements from an array of JSON objects",
  "description": "JSON JSON to SQL INSERT INSERT statements from an array of JSON objects",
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
  "operationId": "json-to-sql",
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
    "to",
    "sql",
    "json to sql insert",
    "data"
  ],
  "sampleInput": "{\n  \"proyecto\": \"Fluxen\",\n  \"version\": \"1.0.0\",\n  \"local\": true,\n  \"herramientas\": 551\n}"
};

export const JSON_TO_SQL_MANIFEST: FeatureManifest = {
  id: 'json-to-sql',
  title: "JSON to SQL INSERT",
  shortDescription: "JSON JSON to SQL INSERT INSERT statements from an array of JSON objects",
  category: 'data',
  experienceKind: 'transformer',
  route: 'tool/json-to-sql',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./json-to-sql.component').then((m) => m.JsonToSqlComponent),
};

export const JSON_TO_SQL_FEATURE: FeatureEntry = {
  definition: JSON_TO_SQL_DEFINITION,
  manifest: JSON_TO_SQL_MANIFEST,
};
