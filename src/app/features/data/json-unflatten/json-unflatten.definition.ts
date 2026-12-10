import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const JSON_UNFLATTEN_DEFINITION: ToolDefinition = {
  "id": "json-unflatten",
  "name": "JSON Unflatten",
  "shortDescription": "JSON Unflatten: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
  "description": "JSON Unflatten: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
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
  "operationId": "json-unflatten",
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
    "unflatten",
    "json unflatten",
    "data"
  ],
  "sampleInput": "{\n  \"proyecto\": \"Fluxen\",\n  \"version\": \"1.0.0\",\n  \"local\": true,\n  \"herramientas\": 551\n}"
};

export const JSON_UNFLATTEN_MANIFEST: FeatureManifest = {
  id: 'json-unflatten',
  title: "JSON Unflatten",
  shortDescription: "JSON Unflatten: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
  category: 'data',
  experienceKind: 'transformer',
  route: 'tool/json-unflatten',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./json-unflatten.component').then((m) => m.JsonUnflattenComponent),
};

export const JSON_UNFLATTEN_FEATURE: FeatureEntry = {
  definition: JSON_UNFLATTEN_DEFINITION,
  manifest: JSON_UNFLATTEN_MANIFEST,
};
