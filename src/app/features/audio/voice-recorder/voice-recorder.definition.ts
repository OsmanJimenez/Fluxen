import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const VOICE_RECORDER_DEFINITION: ToolDefinition = {
  "id": "voice-recorder",
  "name": "Voz Grabador",
  "shortDescription": "Voz Grabador: edita, analiza y sintetiza pistas de audio con vista previa y exportación directa.",
  "description": "Voz Grabador: edita, analiza y sintetiza pistas de audio con vista previa y exportación directa.",
  "category": "audio",
  "icon": "fx-audio",
  "archetype": "recorder",
  "inputFormats": [
    "text"
  ],
  "acceptAttribute": ".mp3,.wav,.ogg,.m4a,.flac,.aac,audio/*",
  "outputFormats": [
    "text"
  ],
  "minFiles": 0,
  "maxFiles": 1,
  "engineId": "media-capture",
  "operationId": "voice-recorder",
  "operationType": "record",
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
    "voice",
    "recorder",
    "voice recorder",
    "audio"
  ]
};

export const VOICE_RECORDER_MANIFEST: FeatureManifest = {
  id: 'voice-recorder',
  title: "Voz Grabador",
  shortDescription: "Voz Grabador: edita, analiza y sintetiza pistas de audio con vista previa y exportación directa.",
  category: 'audio',
  experienceKind: 'capturer',
  route: 'tool/voice-recorder',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./voice-recorder.component').then((m) => m.VoiceRecorderComponent),
};

export const VOICE_RECORDER_FEATURE: FeatureEntry = {
  definition: VOICE_RECORDER_DEFINITION,
  manifest: VOICE_RECORDER_MANIFEST,
};
