import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const TONE_GENERATOR_DEFINITION: ToolDefinition = {
  "id": "tone-generator",
  "name": "Generador de tonos",
  "shortDescription": "Sintetiza ondas senoidales, cuadradas, sierra y triangulares a cualquier frecuencia.",
  "description": "Sintetiza ondas senoidales, cuadradas, sierra y triangulares a cualquier frecuencia.",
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
  "operationId": "tone-generator",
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
    "tone",
    "generator",
    "tone generator",
    "utilities"
  ]
};

export const TONE_GENERATOR_MANIFEST: FeatureManifest = {
  id: 'tone-generator',
  title: "Generador de tonos",
  shortDescription: "Sintetiza ondas senoidales, cuadradas, sierra y triangulares a cualquier frecuencia.",
  category: 'utilities',
  experienceKind: 'generator',
  route: 'tool/tone-generator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./tone-generator.component').then((m) => m.ToneGeneratorComponent),
};

export const TONE_GENERATOR_FEATURE: FeatureEntry = {
  definition: TONE_GENERATOR_DEFINITION,
  manifest: TONE_GENERATOR_MANIFEST,
};
