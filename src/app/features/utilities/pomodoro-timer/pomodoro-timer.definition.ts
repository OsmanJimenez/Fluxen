import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const POMODORO_TIMER_DEFINITION: ToolDefinition = {
  "id": "pomodoro-timer",
  "name": "Temporizador Pomodoro",
  "shortDescription": "Alterna bloques de enfoque y descanso (25/5/15 min) con seguimiento.",
  "description": "Alterna bloques de enfoque y descanso (25/5/15 min) con seguimiento.",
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
  "operationId": "pomodoro-timer",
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
    "pomodoro",
    "timer",
    "pomodoro timer",
    "utilities"
  ]
};

export const POMODORO_TIMER_MANIFEST: FeatureManifest = {
  id: 'pomodoro-timer',
  title: "Temporizador Pomodoro",
  shortDescription: "Alterna bloques de enfoque y descanso (25/5/15 min) con seguimiento.",
  category: 'utilities',
  experienceKind: 'generator',
  route: 'tool/pomodoro-timer',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./pomodoro-timer.component').then((m) => m.PomodoroTimerComponent),
};

export const POMODORO_TIMER_FEATURE: FeatureEntry = {
  definition: POMODORO_TIMER_DEFINITION,
  manifest: POMODORO_TIMER_MANIFEST,
};
