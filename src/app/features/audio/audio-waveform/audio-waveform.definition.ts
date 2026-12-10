import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const AUDIO_WAVEFORM_DEFINITION: ToolDefinition = {
  "id": "audio-waveform",
  "name": "Forma de onda Visor",
  "shortDescription": "Forma de onda Visor: edita, analiza y sintetiza pistas de audio con vista previa y exportación directa.",
  "description": "Forma de onda Visor: edita, analiza y sintetiza pistas de audio con vista previa y exportación directa.",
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
  "operationId": "audio-waveform",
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
    "waveform",
    "waveform viewer",
    "audio"
  ]
};

export const AUDIO_WAVEFORM_MANIFEST: FeatureManifest = {
  id: 'audio-waveform',
  title: "Forma de onda Visor",
  shortDescription: "Forma de onda Visor: edita, analiza y sintetiza pistas de audio con vista previa y exportación directa.",
  category: 'audio',
  experienceKind: 'transformer',
  route: 'tool/audio-waveform',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./audio-waveform.component').then((m) => m.AudioWaveformComponent),
};

export const AUDIO_WAVEFORM_FEATURE: FeatureEntry = {
  definition: AUDIO_WAVEFORM_DEFINITION,
  manifest: AUDIO_WAVEFORM_MANIFEST,
};
