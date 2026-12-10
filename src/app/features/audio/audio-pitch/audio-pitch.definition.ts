import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const AUDIO_PITCH_DEFINITION: ToolDefinition = {
  "id": "audio-pitch",
  "name": "Tono Shifter",
  "shortDescription": "Tono Shifter: edita, analiza y sintetiza pistas de audio con vista previa y exportación directa.",
  "description": "Tono Shifter: edita, analiza y sintetiza pistas de audio con vista previa y exportación directa.",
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
  "operationId": "audio-pitch",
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
    "pitch",
    "pitch shifter",
    "audio"
  ]
};

export const AUDIO_PITCH_MANIFEST: FeatureManifest = {
  id: 'audio-pitch',
  title: "Tono Shifter",
  shortDescription: "Tono Shifter: edita, analiza y sintetiza pistas de audio con vista previa y exportación directa.",
  category: 'audio',
  experienceKind: 'transformer',
  route: 'tool/audio-pitch',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./audio-pitch.component').then((m) => m.AudioPitchComponent),
};

export const AUDIO_PITCH_FEATURE: FeatureEntry = {
  definition: AUDIO_PITCH_DEFINITION,
  manifest: AUDIO_PITCH_MANIFEST,
};
