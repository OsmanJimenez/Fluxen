import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const QUERY_STRING_BUILDER_DEFINITION: ToolDefinition = {
  "id": "query-string-builder",
  "name": "Parámetros URL Constructor",
  "shortDescription": "Parámetros URL Constructor: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "Parámetros URL Constructor: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "category": "developer",
  "icon": "fx-dev",
  "archetype": "text-transform",
  "inputFormats": [
    "text"
  ],
  "acceptAttribute": "*/*",
  "outputFormats": [
    "text"
  ],
  "minFiles": 0,
  "maxFiles": 1,
  "engineId": "dev-text",
  "operationId": "query-string-builder",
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
    "query",
    "string",
    "builder",
    "query string builder",
    "developer"
  ],
  "sampleInput": "q=fluxen\ncategory=developer\nlocal=true"
};

export const QUERY_STRING_BUILDER_MANIFEST: FeatureManifest = {
  id: 'query-string-builder',
  title: "Parámetros URL Constructor",
  shortDescription: "Parámetros URL Constructor: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/query-string-builder',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./query-string-builder.component').then((m) => m.QueryStringBuilderComponent),
};

export const QUERY_STRING_BUILDER_FEATURE: FeatureEntry = {
  definition: QUERY_STRING_BUILDER_DEFINITION,
  manifest: QUERY_STRING_BUILDER_MANIFEST,
};
