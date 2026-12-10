import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const AUDIO_JOINER_DEFINITION: ToolDefinition = {
  "id": "audio-joiner",
  "name": "Audio Joiner",
  "shortDescription": "Audio Audio Joiner Merge several audio files into one, with gaps or crossfades",
  "description": "Audio Audio Joiner Merge several audio files into one, with gaps or crossfades",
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
  "operationId": "audio-joiner",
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
  "parameters": [],
  "keywords": [
    "audio",
    "joiner",
    "audio joiner",
    "audio"
  ]
};

export const AUDIO_JOINER_MANIFEST: FeatureManifest = {
  id: 'audio-joiner',
  title: "Audio Joiner",
  shortDescription: "Audio Audio Joiner Merge several audio files into one, with gaps or crossfades",
  category: 'audio',
  experienceKind: 'transformer',
  route: 'tool/audio-joiner',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./audio-joiner.component').then((m) => m.AudioJoinerComponent),
};

export const AUDIO_JOINER_FEATURE: FeatureEntry = {
  definition: AUDIO_JOINER_DEFINITION,
  manifest: AUDIO_JOINER_MANIFEST,
};
