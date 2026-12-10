import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const JSON_VALIDATOR_DEFINITION: ToolDefinition = {
  "id": "json-validator",
  "name": "JSON Validador",
  "shortDescription": "JSON Validador: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
  "description": "JSON Validador: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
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
  "operationId": "json-validator",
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
    "validator",
    "json validator",
    "data"
  ],
  "sampleInput": "{\n  \"proyecto\": \"Fluxen\",\n  \"version\": \"1.0.0\",\n  \"local\": true,\n  \"herramientas\": 551\n}"
};

export const JSON_VALIDATOR_MANIFEST: FeatureManifest = {
  id: 'json-validator',
  title: "JSON Validador",
  shortDescription: "JSON Validador: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
  category: 'data',
  experienceKind: 'transformer',
  route: 'tool/json-validator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./json-validator.component').then((m) => m.JsonValidatorComponent),
};

export const JSON_VALIDATOR_FEATURE: FeatureEntry = {
  definition: JSON_VALIDATOR_DEFINITION,
  manifest: JSON_VALIDATOR_MANIFEST,
};
