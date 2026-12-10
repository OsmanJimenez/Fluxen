import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const HTTP_CLIENT_DEFINITION: ToolDefinition = {
  "id": "http-client",
  "name": "HTTP Client",
  "shortDescription": "HTTP Client Send GET, POST, PUT, PATCH and DELETE requests from your browser",
  "description": "HTTP Client Send GET, POST, PUT, PATCH and DELETE requests from your browser",
  "category": "developer",
  "icon": "fx-dev",
  "archetype": "http-client",
  "inputFormats": [
    "text"
  ],
  "acceptAttribute": "*/*",
  "outputFormats": [
    "text"
  ],
  "minFiles": 0,
  "maxFiles": 1,
  "engineId": "http-client",
  "operationId": "http-client",
  "operationType": "request",
  "fidelity": "lossless",
  "limitations": [
    "Esta herramienta realiza solicitudes HTTP directas desde tu navegador respetando CORS."
  ],
  "requiredCapabilities": [],
  "offlineCapable": false,
  "requiresExternalNetwork": true,
  "supportsBatch": false,
  "supportsCancel": true,
  "supportsRealProgress": false,
  "supportsPreview": true,
  "supportsPipeline": false,
  "availability": "available",
  "parameters": [],
  "keywords": [
    "http",
    "client",
    "http client",
    "developer"
  ]
};

export const HTTP_CLIENT_MANIFEST: FeatureManifest = {
  id: 'http-client',
  title: "HTTP Client",
  shortDescription: "HTTP Client Send GET, POST, PUT, PATCH and DELETE requests from your browser",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/http-client',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: false,
  },
  loadComponent: () =>
    import('./http-client.component').then((m) => m.HttpClientComponent),
};

export const HTTP_CLIENT_FEATURE: FeatureEntry = {
  definition: HTTP_CLIENT_DEFINITION,
  manifest: HTTP_CLIENT_MANIFEST,
};
