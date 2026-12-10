import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const AUDIO_SPEED_DEFINITION: ToolDefinition = {
  "id": "audio-speed",
  "name": "Change Audio Speed",
  "shortDescription": "Audio · Video Change Audio Speed Speed up or slow down audio (pitch follows, like a tape)",
  "description": "Audio · Video Change Audio Speed Speed up or slow down audio (pitch follows, like a tape)",
  "category": "audio",
  "icon": "fx-audio",
  "archetype": "file-workspace",
  "inputFormats": [
    "*"
  ],
  "acceptAttribute": ".mp3,.wav,.ogg,.m4a,.flac,.aac,audio/*",
  "outputFormats": [
    "bin"
  ],
  "minFiles": 1,
  "maxFiles": 20,
  "engineId": "web-audio",
  "operationId": "audio-speed",
  "operationType": "transform",
  "fidelity": "lossless",
  "limitations": [
    "Procesamiento 100 % local en tu dispositivo."
  ],
  "requiredCapabilities": [],
  "offlineCapable": true,
  "requiresExternalNetwork": false,
  "supportsBatch": true,
  "supportsCancel": true,
  "supportsRealProgress": true,
  "supportsPreview": true,
  "supportsPipeline": true,
  "availability": "available",
  "parameters": [
    {
      "key": "rate",
      "label": "Velocidad (x)",
      "type": "range",
      "defaultValue": 1.25,
      "min": 0.5,
      "max": 2,
      "step": 0.05,
      "unit": "x"
    }
  ],
  "keywords": [
    "audio",
    "speed",
    "change audio speed",
    "audio"
  ]
};

export const AUDIO_SPEED_MANIFEST: FeatureManifest = {
  id: 'audio-speed',
  title: "Change Audio Speed",
  shortDescription: "Audio · Video Change Audio Speed Speed up or slow down audio (pitch follows, like a tape)",
  category: 'audio',
  experienceKind: 'transformer',
  route: 'tool/audio-speed',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./audio-speed.component').then((m) => m.AudioSpeedComponent),
};

export const AUDIO_SPEED_FEATURE: FeatureEntry = {
  definition: AUDIO_SPEED_DEFINITION,
  manifest: AUDIO_SPEED_MANIFEST,
};
