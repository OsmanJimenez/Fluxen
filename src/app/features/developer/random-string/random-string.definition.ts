import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const RANDOM_STRING_DEFINITION: ToolDefinition = {
  "id": "random-string",
  "name": "Aleatorio String Generador",
  "shortDescription": "Aleatorio String Generador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "Aleatorio String Generador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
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
  "operationId": "random-string",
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
    "string",
    "random string generator",
    "developer"
  ]
};

export const RANDOM_STRING_MANIFEST: FeatureManifest = {
  id: 'random-string',
  title: "Aleatorio String Generador",
  shortDescription: "Aleatorio String Generador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'generator',
  route: 'tool/random-string',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./random-string.component').then((m) => m.RandomStringComponent),
};

export const RANDOM_STRING_FEATURE: FeatureEntry = {
  definition: RANDOM_STRING_DEFINITION,
  manifest: RANDOM_STRING_MANIFEST,
};
