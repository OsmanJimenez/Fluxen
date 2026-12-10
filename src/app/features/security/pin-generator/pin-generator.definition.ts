import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PIN_GENERATOR_DEFINITION: ToolDefinition = {
  "id": "pin-generator",
  "name": "PIN Generador",
  "shortDescription": "PIN Generador: protege datos y verifica integridad criptográfica con vista previa y exportación directa.",
  "description": "PIN Generador: protege datos y verifica integridad criptográfica con vista previa y exportación directa.",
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
  "operationId": "pin-generator",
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
    "pin",
    "generator",
    "pin generator",
    "security"
  ]
};

export const PIN_GENERATOR_MANIFEST: FeatureManifest = {
  id: 'pin-generator',
  title: "PIN Generador",
  shortDescription: "PIN Generador: protege datos y verifica integridad criptográfica con vista previa y exportación directa.",
  category: 'security',
  experienceKind: 'generator',
  route: 'tool/pin-generator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./pin-generator.component').then((m) => m.PinGeneratorComponent),
};

export const PIN_GENERATOR_FEATURE: FeatureEntry = {
  definition: PIN_GENERATOR_DEFINITION,
  manifest: PIN_GENERATOR_MANIFEST,
};
