import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const TIMER_DEFINITION: ToolDefinition = {
  "id": "timer",
  "name": "Countdown Timer",
  "shortDescription": "Countdown Timer Minutes-and-seconds timer with an alarm",
  "description": "Countdown Timer Minutes-and-seconds timer with an alarm",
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
  "operationId": "timer",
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
    "timer",
    "countdown timer",
    "utilities"
  ]
};

export const TIMER_MANIFEST: FeatureManifest = {
  id: 'timer',
  title: "Countdown Timer",
  shortDescription: "Countdown Timer Minutes-and-seconds timer with an alarm",
  category: 'utilities',
  experienceKind: 'generator',
  route: 'tool/timer',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./timer.component').then((m) => m.TimerComponent),
};

export const TIMER_FEATURE: FeatureEntry = {
  definition: TIMER_DEFINITION,
  manifest: TIMER_MANIFEST,
};
