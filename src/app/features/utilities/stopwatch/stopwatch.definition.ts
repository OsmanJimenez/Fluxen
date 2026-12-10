import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const STOPWATCH_DEFINITION: ToolDefinition = {
  "id": "stopwatch",
  "name": "Cronómetro",
  "shortDescription": "Cronómetro preciso con registro de vueltas parciales.",
  "description": "Cronómetro preciso con registro de vueltas parciales.",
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
  "operationId": "stopwatch",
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
    "stopwatch",
    "stopwatch",
    "utilities"
  ]
};

export const STOPWATCH_MANIFEST: FeatureManifest = {
  id: 'stopwatch',
  title: "Cronómetro",
  shortDescription: "Cronómetro preciso con registro de vueltas parciales.",
  category: 'utilities',
  experienceKind: 'generator',
  route: 'tool/stopwatch',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./stopwatch.component').then((m) => m.StopwatchComponent),
};

export const STOPWATCH_FEATURE: FeatureEntry = {
  definition: STOPWATCH_DEFINITION,
  manifest: STOPWATCH_MANIFEST,
};
