import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const JSON_SCHEMA_DEFINITION: ToolDefinition = {
  "id": "json-schema",
  "name": "JSON Schema Generador",
  "shortDescription": "JSON Schema Generador: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
  "description": "JSON Schema Generador: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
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
  "operationId": "json-schema",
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
    "schema",
    "json schema generator",
    "data"
  ],
  "sampleInput": "{\n  \"proyecto\": \"Fluxen\",\n  \"version\": \"1.0.0\",\n  \"local\": true,\n  \"herramientas\": 551\n}"
};

export const JSON_SCHEMA_MANIFEST: FeatureManifest = {
  id: 'json-schema',
  title: "JSON Schema Generador",
  shortDescription: "JSON Schema Generador: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
  category: 'data',
  experienceKind: 'transformer',
  route: 'tool/json-schema',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./json-schema.component').then((m) => m.JsonSchemaComponent),
};

export const JSON_SCHEMA_FEATURE: FeatureEntry = {
  definition: JSON_SCHEMA_DEFINITION,
  manifest: JSON_SCHEMA_MANIFEST,
};
