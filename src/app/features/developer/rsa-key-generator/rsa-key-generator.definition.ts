import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const RSA_KEY_GENERATOR_DEFINITION: ToolDefinition = {
  "id": "rsa-key-generator",
  "name": "RSA Key Generador",
  "shortDescription": "RSA Key Generador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "RSA Key Generador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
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
  title: "RSA Key Generador",
  shortDescription: "RSA Key Generador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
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
