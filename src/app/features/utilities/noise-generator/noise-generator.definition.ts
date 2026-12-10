import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const NOISE_GENERATOR_DEFINITION: ToolDefinition = {
  "id": "noise-generator",
  "name": "Ruido blanco, rosa y marrón",
  "shortDescription": "Genera ruido acústico continuo para enfoque, descanso o pruebas.",
  "description": "Genera ruido acústico continuo para enfoque, descanso o pruebas.",
  "category": "utilities",
  "icon": "fx-calculator",
  "archetype": "audio-synth",
  "inputFormats": [
    "text"
  ],
  "acceptAttribute": "*/*",
  "outputFormats": [
    "text"
  ],
  "minFiles": 0,
  "maxFiles": 1,
  "engineId": "web-audio",
  "operationId": "noise-generator",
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
    "noise",
    "generator",
    "white / pink / brown noise",
    "utilities"
  ]
};

export const NOISE_GENERATOR_MANIFEST: FeatureManifest = {
  id: 'noise-generator',
  title: "Ruido blanco, rosa y marrón",
  shortDescription: "Genera ruido acústico continuo para enfoque, descanso o pruebas.",
  category: 'utilities',
  experienceKind: 'generator',
  route: 'tool/noise-generator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./noise-generator.component').then((m) => m.NoiseGeneratorComponent),
};

export const NOISE_GENERATOR_FEATURE: FeatureEntry = {
  definition: NOISE_GENERATOR_DEFINITION,
  manifest: NOISE_GENERATOR_MANIFEST,
};
