import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PASSPHRASE_GENERATOR_DEFINITION: ToolDefinition = {
  "id": "passphrase-generator",
  "name": "Generador de frases clave",
  "shortDescription": "Genera frases de paso memorables basadas en listas de palabras CSPRNG.",
  "description": "Genera frases de paso memorables basadas en listas de palabras CSPRNG.",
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
  "operationId": "passphrase-generator",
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
    "passphrase",
    "generator",
    "passphrase generator",
    "security"
  ]
};

export const PASSPHRASE_GENERATOR_MANIFEST: FeatureManifest = {
  id: 'passphrase-generator',
  title: "Generador de frases clave",
  shortDescription: "Genera frases de paso memorables basadas en listas de palabras CSPRNG.",
  category: 'security',
  experienceKind: 'generator',
  route: 'tool/passphrase-generator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./passphrase-generator.component').then((m) => m.PassphraseGeneratorComponent),
};

export const PASSPHRASE_GENERATOR_FEATURE: FeatureEntry = {
  definition: PASSPHRASE_GENERATOR_DEFINITION,
  manifest: PASSPHRASE_GENERATOR_MANIFEST,
};
