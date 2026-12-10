import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const AUDIO_TRIMMER_DEFINITION: ToolDefinition = {
  "id": "audio-trimmer",
  "name": "Audio Recortador",
  "shortDescription": "Audio Recortador: edita, analiza y sintetiza pistas de audio con vista previa y exportación directa.",
  "description": "Audio Recortador: edita, analiza y sintetiza pistas de audio con vista previa y exportación directa.",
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
  "operationId": "audio-trimmer",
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
    "trimmer",
    "audio trimmer",
    "audio"
  ]
};

export const AUDIO_TRIMMER_MANIFEST: FeatureManifest = {
  id: 'audio-trimmer',
  title: "Audio Recortador",
  shortDescription: "Audio Recortador: edita, analiza y sintetiza pistas de audio con vista previa y exportación directa.",
  category: 'audio',
  experienceKind: 'transformer',
  route: 'tool/audio-trimmer',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./audio-trimmer.component').then((m) => m.AudioTrimmerComponent),
};

export const AUDIO_TRIMMER_FEATURE: FeatureEntry = {
  definition: AUDIO_TRIMMER_DEFINITION,
  manifest: AUDIO_TRIMMER_MANIFEST,
};
