import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const SSH_KEY_GENERATOR_DEFINITION: ToolDefinition = {
  "id": "ssh-key-generator",
  "name": "SSH Key Generador",
  "shortDescription": "SSH Key Generador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "SSH Key Generador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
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
  "operationId": "ssh-key-generator",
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
    "ssh",
    "key",
    "generator",
    "ssh key generator",
    "developer"
  ]
};

export const SSH_KEY_GENERATOR_MANIFEST: FeatureManifest = {
  id: 'ssh-key-generator',
  title: "SSH Key Generador",
  shortDescription: "SSH Key Generador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'generator',
  route: 'tool/ssh-key-generator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./ssh-key-generator.component').then((m) => m.SshKeyGeneratorComponent),
};

export const SSH_KEY_GENERATOR_FEATURE: FeatureEntry = {
  definition: SSH_KEY_GENERATOR_DEFINITION,
  manifest: SSH_KEY_GENERATOR_MANIFEST,
};
