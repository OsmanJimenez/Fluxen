import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const COUNTDOWN_TIMER_DEFINITION: ToolDefinition = {
  "id": "countdown-timer",
  "name": "Cuenta regresiva",
  "shortDescription": "Muestra el tiempo restante o transcurrido respecto a cualquier fecha.",
  "description": "Muestra el tiempo restante o transcurrido respecto a cualquier fecha.",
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
  "operationId": "countdown-timer",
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
    "countdown",
    "timer",
    "countdown",
    "utilities"
  ]
};

export const COUNTDOWN_TIMER_MANIFEST: FeatureManifest = {
  id: 'countdown-timer',
  title: "Cuenta regresiva",
  shortDescription: "Muestra el tiempo restante o transcurrido respecto a cualquier fecha.",
  category: 'utilities',
  experienceKind: 'generator',
  route: 'tool/countdown-timer',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./countdown-timer.component').then((m) => m.CountdownTimerComponent),
};

export const COUNTDOWN_TIMER_FEATURE: FeatureEntry = {
  definition: COUNTDOWN_TIMER_DEFINITION,
  manifest: COUNTDOWN_TIMER_MANIFEST,
};
