import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const QUERY_STRING_PARSER_DEFINITION: ToolDefinition = {
  "id": "query-string-parser",
  "name": "Query String Parser",
  "shortDescription": "Query String Parser See every parameter in a URL, decoded",
  "description": "Query String Parser See every parameter in a URL, decoded",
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
  "operationId": "query-string-parser",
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
    "parser",
    "query string parser",
    "developer"
  ],
  "sampleInput": "q=fluxen\ncategory=developer\nlocal=true"
};

export const QUERY_STRING_PARSER_MANIFEST: FeatureManifest = {
  id: 'query-string-parser',
  title: "Query String Parser",
  shortDescription: "Query String Parser See every parameter in a URL, decoded",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/query-string-parser',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./query-string-parser.component').then((m) => m.QueryStringParserComponent),
};

export const QUERY_STRING_PARSER_FEATURE: FeatureEntry = {
  definition: QUERY_STRING_PARSER_DEFINITION,
  manifest: QUERY_STRING_PARSER_MANIFEST,
};
