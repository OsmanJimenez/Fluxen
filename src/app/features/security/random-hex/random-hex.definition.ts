import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const RANDOM_HEX_DEFINITION: ToolDefinition = {
  "id": "random-hex",
  "name": "Aleatorio Hex Generador",
  "shortDescription": "Aleatorio Hex Generador: protege datos y verifica integridad criptográfica con vista previa y exportación directa.",
  "description": "Aleatorio Hex Generador: protege datos y verifica integridad criptográfica con vista previa y exportación directa.",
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
  "operationId": "random-hex",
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
    "hex",
    "random hex generator",
    "security"
  ]
};

export const RANDOM_HEX_MANIFEST: FeatureManifest = {
  id: 'random-hex',
  title: "Aleatorio Hex Generador",
  shortDescription: "Aleatorio Hex Generador: protege datos y verifica integridad criptográfica con vista previa y exportación directa.",
  category: 'security',
  experienceKind: 'generator',
  route: 'tool/random-hex',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./random-hex.component').then((m) => m.RandomHexComponent),
};

export const RANDOM_HEX_FEATURE: FeatureEntry = {
  definition: RANDOM_HEX_DEFINITION,
  manifest: RANDOM_HEX_MANIFEST,
};
