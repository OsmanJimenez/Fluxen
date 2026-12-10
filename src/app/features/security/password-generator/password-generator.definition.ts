import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PASSWORD_GENERATOR_DEFINITION: ToolDefinition = {
  "id": "password-generator",
  "name": "Generador de contraseñas",
  "shortDescription": "Crea contraseñas seguras con entropía criptográfica configurable.",
  "description": "Crea contraseñas seguras con entropía criptográfica configurable.",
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
  "operationId": "password-generator",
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
    "password",
    "generator",
    "password generator",
    "security"
  ]
};

export const PASSWORD_GENERATOR_MANIFEST: FeatureManifest = {
  id: 'password-generator',
  title: "Generador de contraseñas",
  shortDescription: "Crea contraseñas seguras con entropía criptográfica configurable.",
  category: 'security',
  experienceKind: 'generator',
  route: 'tool/password-generator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./password-generator.component').then((m) => m.PasswordGeneratorComponent),
};

export const PASSWORD_GENERATOR_FEATURE: FeatureEntry = {
  definition: PASSWORD_GENERATOR_DEFINITION,
  manifest: PASSWORD_GENERATOR_MANIFEST,
};
