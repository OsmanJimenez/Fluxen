import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const METRONOME_DEFINITION: ToolDefinition = {
  "id": "metronome",
  "name": "Metrónomo",
  "shortDescription": "Pulso acústico preciso con acento de compás entre 30 y 260 BPM.",
  "description": "Pulso acústico preciso con acento de compás entre 30 y 260 BPM.",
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
  "operationId": "metronome",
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
    "metronome",
    "metronome",
    "utilities"
  ]
};

export const METRONOME_MANIFEST: FeatureManifest = {
  id: 'metronome',
  title: "Metrónomo",
  shortDescription: "Pulso acústico preciso con acento de compás entre 30 y 260 BPM.",
  category: 'utilities',
  experienceKind: 'generator',
  route: 'tool/metronome',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./metronome.component').then((m) => m.MetronomeComponent),
};

export const METRONOME_FEATURE: FeatureEntry = {
  definition: METRONOME_DEFINITION,
  manifest: METRONOME_MANIFEST,
};
