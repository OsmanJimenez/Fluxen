import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const AUDIO_SPECTROGRAM_DEFINITION: ToolDefinition = {
  "id": "audio-spectrogram",
  "name": "Audio Espectrograma",
  "shortDescription": "Audio Espectrograma: edita, analiza y sintetiza pistas de audio con vista previa y exportación directa.",
  "description": "Audio Espectrograma: edita, analiza y sintetiza pistas de audio con vista previa y exportación directa.",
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
  "operationId": "audio-spectrogram",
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
    "spectrogram",
    "audio spectrogram",
    "audio"
  ]
};

export const AUDIO_SPECTROGRAM_MANIFEST: FeatureManifest = {
  id: 'audio-spectrogram',
  title: "Audio Espectrograma",
  shortDescription: "Audio Espectrograma: edita, analiza y sintetiza pistas de audio con vista previa y exportación directa.",
  category: 'audio',
  experienceKind: 'transformer',
  route: 'tool/audio-spectrogram',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./audio-spectrogram.component').then((m) => m.AudioSpectrogramComponent),
};

export const AUDIO_SPECTROGRAM_FEATURE: FeatureEntry = {
  definition: AUDIO_SPECTROGRAM_DEFINITION,
  manifest: AUDIO_SPECTROGRAM_MANIFEST,
};
