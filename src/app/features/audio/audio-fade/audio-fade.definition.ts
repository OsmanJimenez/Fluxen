import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const AUDIO_FADE_DEFINITION: ToolDefinition = {
  "id": "audio-fade",
  "name": "Audio Fundido In / Out",
  "shortDescription": "Audio Fundido In / Out: edita, analiza y sintetiza pistas de audio con vista previa y exportación directa.",
  "description": "Audio Fundido In / Out: edita, analiza y sintetiza pistas de audio con vista previa y exportación directa.",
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
  "operationId": "audio-fade",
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
      "key": "fadeSeconds",
      "label": "Duración de fade (s)",
      "type": "range",
      "defaultValue": 2,
      "min": 0.5,
      "max": 10,
      "step": 0.5,
      "unit": "s"
    }
  ],
  "keywords": [
    "audio",
    "fade",
    "audio fade in / out",
    "audio"
  ]
};

export const AUDIO_FADE_MANIFEST: FeatureManifest = {
  id: 'audio-fade',
  title: "Audio Fundido In / Out",
  shortDescription: "Audio Fundido In / Out: edita, analiza y sintetiza pistas de audio con vista previa y exportación directa.",
  category: 'audio',
  experienceKind: 'transformer',
  route: 'tool/audio-fade',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./audio-fade.component').then((m) => m.AudioFadeComponent),
};

export const AUDIO_FADE_FEATURE: FeatureEntry = {
  definition: AUDIO_FADE_DEFINITION,
  manifest: AUDIO_FADE_MANIFEST,
};
