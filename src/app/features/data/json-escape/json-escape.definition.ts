import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const JSON_ESCAPE_DEFINITION: ToolDefinition = {
  "id": "json-escape",
  "name": "JSON Escape",
  "shortDescription": "JSON Escape: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
  "description": "JSON Escape: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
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
  "operationId": "json-escape",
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
    "escape",
    "json escape",
    "data"
  ],
  "sampleInput": "{\n  \"proyecto\": \"Fluxen\",\n  \"version\": \"1.0.0\",\n  \"local\": true,\n  \"herramientas\": 551\n}"
};

export const JSON_ESCAPE_MANIFEST: FeatureManifest = {
  id: 'json-escape',
  title: "JSON Escape",
  shortDescription: "JSON Escape: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
  category: 'data',
  experienceKind: 'transformer',
  route: 'tool/json-escape',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./json-escape.component').then((m) => m.JsonEscapeComponent),
};

export const JSON_ESCAPE_FEATURE: FeatureEntry = {
  definition: JSON_ESCAPE_DEFINITION,
  manifest: JSON_ESCAPE_MANIFEST,
};
