import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const JSON_MINIFIER_DEFINITION: ToolDefinition = {
  "id": "json-minifier",
  "name": "JSON Minificador",
  "shortDescription": "JSON Minificador: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
  "description": "JSON Minificador: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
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
  "operationId": "json-minifier",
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
    "minifier",
    "json minifier",
    "data"
  ],
  "sampleInput": "{\n  \"proyecto\": \"Fluxen\",\n  \"version\": \"1.0.0\",\n  \"local\": true,\n  \"herramientas\": 551\n}"
};

export const JSON_MINIFIER_MANIFEST: FeatureManifest = {
  id: 'json-minifier',
  title: "JSON Minificador",
  shortDescription: "JSON Minificador: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
  category: 'data',
  experienceKind: 'transformer',
  route: 'tool/json-minifier',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./json-minifier.component').then((m) => m.JsonMinifierComponent),
};

export const JSON_MINIFIER_FEATURE: FeatureEntry = {
  definition: JSON_MINIFIER_DEFINITION,
  manifest: JSON_MINIFIER_MANIFEST,
};
