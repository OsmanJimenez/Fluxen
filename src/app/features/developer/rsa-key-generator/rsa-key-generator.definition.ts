import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const RSA_KEY_GENERATOR_DEFINITION: ToolDefinition = {
  "id": "rsa-key-generator",
  "name": "RSA Key Generator",
  "shortDescription": "RSA Key Generator 2048–4096-bit RSA keys in PEM (SPKI / PKCS#8)",
  "description": "RSA Key Generator 2048–4096-bit RSA keys in PEM (SPKI / PKCS#8)",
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
  "operationId": "rsa-key-generator",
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
    "rsa",
    "key",
    "generator",
    "rsa key generator",
    "developer"
  ]
};

export const RSA_KEY_GENERATOR_MANIFEST: FeatureManifest = {
  id: 'rsa-key-generator',
  title: "RSA Key Generator",
  shortDescription: "RSA Key Generator 2048–4096-bit RSA keys in PEM (SPKI / PKCS#8)",
  category: 'developer',
  experienceKind: 'generator',
  route: 'tool/rsa-key-generator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./rsa-key-generator.component').then((m) => m.RsaKeyGeneratorComponent),
};

export const RSA_KEY_GENERATOR_FEATURE: FeatureEntry = {
  definition: RSA_KEY_GENERATOR_DEFINITION,
  manifest: RSA_KEY_GENERATOR_MANIFEST,
};
