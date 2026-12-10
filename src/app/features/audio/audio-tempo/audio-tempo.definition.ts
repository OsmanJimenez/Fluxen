import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const AUDIO_TEMPO_DEFINITION: ToolDefinition = {
  "id": "audio-tempo",
  "name": "Change Tempo (Keep Tono)",
  "shortDescription": "Change Tempo (Keep Tono): edita, analiza y sintetiza pistas de audio con vista previa y exportación directa.",
  "description": "Change Tempo (Keep Tono): edita, analiza y sintetiza pistas de audio con vista previa y exportación directa.",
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
  "operationId": "audio-tempo",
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
    "tempo",
    "change tempo (keep pitch)",
    "audio"
  ]
};

export const AUDIO_TEMPO_MANIFEST: FeatureManifest = {
  id: 'audio-tempo',
  title: "Change Tempo (Keep Tono)",
  shortDescription: "Change Tempo (Keep Tono): edita, analiza y sintetiza pistas de audio con vista previa y exportación directa.",
  category: 'audio',
  experienceKind: 'transformer',
  route: 'tool/audio-tempo',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./audio-tempo.component').then((m) => m.AudioTempoComponent),
};

export const AUDIO_TEMPO_FEATURE: FeatureEntry = {
  definition: AUDIO_TEMPO_DEFINITION,
  manifest: AUDIO_TEMPO_MANIFEST,
};
