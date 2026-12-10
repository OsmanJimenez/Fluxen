import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const JSON_FORMATTER_DEFINITION: ToolDefinition = {
  "id": "json-formatter",
  "name": "JSON Formateador",
  "shortDescription": "JSON Formateador: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
  "description": "JSON Formateador: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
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
  "operationId": "json-formatter",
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
    "formatter",
    "json formatter",
    "data"
  ],
  "sampleInput": "{\n  \"proyecto\": \"Fluxen\",\n  \"version\": \"1.0.0\",\n  \"local\": true,\n  \"herramientas\": 551\n}"
};

export const JSON_FORMATTER_MANIFEST: FeatureManifest = {
  id: 'json-formatter',
  title: "JSON Formateador",
  shortDescription: "JSON Formateador: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
  category: 'data',
  experienceKind: 'transformer',
  route: 'tool/json-formatter',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./json-formatter.component').then((m) => m.JsonFormatterComponent),
};

export const JSON_FORMATTER_FEATURE: FeatureEntry = {
  definition: JSON_FORMATTER_DEFINITION,
  manifest: JSON_FORMATTER_MANIFEST,
};
