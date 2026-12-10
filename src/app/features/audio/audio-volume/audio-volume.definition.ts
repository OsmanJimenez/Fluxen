import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const AUDIO_VOLUME_DEFINITION: ToolDefinition = {
  "id": "audio-volume",
  "name": "Change Audio Volumen",
  "shortDescription": "Change Audio Volumen: edita, analiza y sintetiza pistas de audio con vista previa y exportación directa.",
  "description": "Change Audio Volumen: edita, analiza y sintetiza pistas de audio con vista previa y exportación directa.",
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
  "operationId": "audio-volume",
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
      "key": "gain",
      "label": "Volumen (%)",
      "type": "range",
      "defaultValue": 150,
      "min": 10,
      "max": 300,
      "step": 10,
      "unit": "%"
    }
  ],
  "keywords": [
    "audio",
    "volume",
    "change audio volume",
    "audio"
  ]
};

export const AUDIO_VOLUME_MANIFEST: FeatureManifest = {
  id: 'audio-volume',
  title: "Change Audio Volumen",
  shortDescription: "Change Audio Volumen: edita, analiza y sintetiza pistas de audio con vista previa y exportación directa.",
  category: 'audio',
  experienceKind: 'transformer',
  route: 'tool/audio-volume',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./audio-volume.component').then((m) => m.AudioVolumeComponent),
};

export const AUDIO_VOLUME_FEATURE: FeatureEntry = {
  definition: AUDIO_VOLUME_DEFINITION,
  manifest: AUDIO_VOLUME_MANIFEST,
};
