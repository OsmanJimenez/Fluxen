import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const RANDOM_BASE64_DEFINITION: ToolDefinition = {
  "id": "random-base64",
  "name": "Aleatorio Base64 / Key Generador",
  "shortDescription": "Aleatorio Base64 / Key Generador: protege datos y verifica integridad criptográfica con vista previa y exportación directa.",
  "description": "Aleatorio Base64 / Key Generador: protege datos y verifica integridad criptográfica con vista previa y exportación directa.",
  "category": "security",
  "icon": "fx-security",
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
  "operationId": "random-base64",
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
    "random",
    "base64",
    "random base64 / key generator",
    "security"
  ]
};

export const RANDOM_BASE64_MANIFEST: FeatureManifest = {
  id: 'random-base64',
  title: "Aleatorio Base64 / Key Generador",
  shortDescription: "Aleatorio Base64 / Key Generador: protege datos y verifica integridad criptográfica con vista previa y exportación directa.",
  category: 'security',
  experienceKind: 'generator',
  route: 'tool/random-base64',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./random-base64.component').then((m) => m.RandomBase64Component),
};

export const RANDOM_BASE64_FEATURE: FeatureEntry = {
  definition: RANDOM_BASE64_DEFINITION,
  manifest: RANDOM_BASE64_MANIFEST,
};
