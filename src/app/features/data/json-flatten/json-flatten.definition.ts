import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const JSON_FLATTEN_DEFINITION: ToolDefinition = {
  "id": "json-flatten",
  "name": "JSON Flatten",
  "shortDescription": "JSON Flatten: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
  "description": "JSON Flatten: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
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
  "operationId": "json-flatten",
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
    "flatten",
    "json flatten",
    "data"
  ],
  "sampleInput": "{\n  \"proyecto\": \"Fluxen\",\n  \"version\": \"1.0.0\",\n  \"local\": true,\n  \"herramientas\": 551\n}"
};

export const JSON_FLATTEN_MANIFEST: FeatureManifest = {
  id: 'json-flatten',
  title: "JSON Flatten",
  shortDescription: "JSON Flatten: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
  category: 'data',
  experienceKind: 'transformer',
  route: 'tool/json-flatten',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./json-flatten.component').then((m) => m.JsonFlattenComponent),
};

export const JSON_FLATTEN_FEATURE: FeatureEntry = {
  definition: JSON_FLATTEN_DEFINITION,
  manifest: JSON_FLATTEN_MANIFEST,
};
