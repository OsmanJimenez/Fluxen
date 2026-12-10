import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const JSON_UNESCAPE_DEFINITION: ToolDefinition = {
  "id": "json-unescape",
  "name": "JSON Unescape",
  "shortDescription": "JSON Unescape: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
  "description": "JSON Unescape: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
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
  "operationId": "json-unescape",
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
    "unescape",
    "json unescape",
    "data"
  ],
  "sampleInput": "{\n  \"proyecto\": \"Fluxen\",\n  \"version\": \"1.0.0\",\n  \"local\": true,\n  \"herramientas\": 551\n}"
};

export const JSON_UNESCAPE_MANIFEST: FeatureManifest = {
  id: 'json-unescape',
  title: "JSON Unescape",
  shortDescription: "JSON Unescape: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
  category: 'data',
  experienceKind: 'transformer',
  route: 'tool/json-unescape',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./json-unescape.component').then((m) => m.JsonUnescapeComponent),
};

export const JSON_UNESCAPE_FEATURE: FeatureEntry = {
  definition: JSON_UNESCAPE_DEFINITION,
  manifest: JSON_UNESCAPE_MANIFEST,
};
