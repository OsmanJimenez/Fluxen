import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const KEY_PAIR_GENERATOR_DEFINITION: ToolDefinition = {
  "id": "key-pair-generator",
  "name": "Key Pair Generator",
  "shortDescription": "Key Pair Generator Ed25519, RSA and ECDSA keys as OpenSSH, PEM and JWK",
  "description": "Key Pair Generator Ed25519, RSA and ECDSA keys as OpenSSH, PEM and JWK",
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
  "operationId": "key-pair-generator",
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
    "key",
    "pair",
    "generator",
    "key pair generator",
    "developer"
  ]
};

export const KEY_PAIR_GENERATOR_MANIFEST: FeatureManifest = {
  id: 'key-pair-generator',
  title: "Key Pair Generator",
  shortDescription: "Key Pair Generator Ed25519, RSA and ECDSA keys as OpenSSH, PEM and JWK",
  category: 'developer',
  experienceKind: 'generator',
  route: 'tool/key-pair-generator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./key-pair-generator.component').then((m) => m.KeyPairGeneratorComponent),
};

export const KEY_PAIR_GENERATOR_FEATURE: FeatureEntry = {
  definition: KEY_PAIR_GENERATOR_DEFINITION,
  manifest: KEY_PAIR_GENERATOR_MANIFEST,
};
