import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const JWT_GENERATOR_DEFINITION: ToolDefinition = {
  "id": "jwt-generator",
  "name": "Generador y firmador JWT",
  "shortDescription": "Crea y firma tokens JWT con HMAC-SHA256 usando Web Crypto.",
  "description": "Crea y firma tokens JWT con HMAC-SHA256 usando Web Crypto.",
  "category": "developer",
  "icon": "fx-dev",
  "archetype": "generator",
  "inputFormats": [
    "text"
  ],
  "acceptAttribute": "*/*",
  "outputFormats": [
    "text"
  ],
  "minFiles": 0,
  "maxFiles": 1,
  "engineId": "web-crypto",
  "operationId": "jwt-generator",
  "operationType": "generate",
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
  "supportsPipeline": false,
  "availability": "available",
  "parameters": [],
  "keywords": [
    "jwt",
    "generator",
    "jwt generator / signer",
    "developer"
  ]
};

export const JWT_GENERATOR_MANIFEST: FeatureManifest = {
  id: 'jwt-generator',
  title: "Generador y firmador JWT",
  shortDescription: "Crea y firma tokens JWT con HMAC-SHA256 usando Web Crypto.",
  category: 'developer',
  experienceKind: 'generator',
  route: 'tool/jwt-generator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./jwt-generator.component').then((m) => m.JwtGeneratorComponent),
};

export const JWT_GENERATOR_FEATURE: FeatureEntry = {
  definition: JWT_GENERATOR_DEFINITION,
  manifest: JWT_GENERATOR_MANIFEST,
};
