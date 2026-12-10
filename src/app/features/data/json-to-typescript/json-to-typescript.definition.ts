import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const JSON_TO_TYPESCRIPT_DEFINITION: ToolDefinition = {
  "id": "json-to-typescript",
  "name": "JSON a TypeScript",
  "shortDescription": "JSON a TypeScript: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
  "description": "JSON a TypeScript: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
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
  "operationId": "json-to-typescript",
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
    "typescript",
    "json to typescript",
    "data"
  ],
  "sampleInput": "{\n  \"proyecto\": \"Fluxen\",\n  \"version\": \"1.0.0\",\n  \"local\": true,\n  \"herramientas\": 551\n}"
};

export const JSON_TO_TYPESCRIPT_MANIFEST: FeatureManifest = {
  id: 'json-to-typescript',
  title: "JSON a TypeScript",
  shortDescription: "JSON a TypeScript: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
  category: 'data',
  experienceKind: 'transformer',
  route: 'tool/json-to-typescript',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./json-to-typescript.component').then((m) => m.JsonToTypescriptComponent),
};

export const JSON_TO_TYPESCRIPT_FEATURE: FeatureEntry = {
  definition: JSON_TO_TYPESCRIPT_DEFINITION,
  manifest: JSON_TO_TYPESCRIPT_MANIFEST,
};
