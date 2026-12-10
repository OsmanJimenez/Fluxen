import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const REVERSE_AUDIO_DEFINITION: ToolDefinition = {
  "id": "reverse-audio",
  "name": "Invertir Audio",
  "shortDescription": "Invertir Audio: edita, analiza y sintetiza pistas de audio con vista previa y exportación directa.",
  "description": "Invertir Audio: edita, analiza y sintetiza pistas de audio con vista previa y exportación directa.",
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
  "operationId": "reverse-audio",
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
    "reverse",
    "audio",
    "reverse audio",
    "audio"
  ]
};

export const REVERSE_AUDIO_MANIFEST: FeatureManifest = {
  id: 'reverse-audio',
  title: "Invertir Audio",
  shortDescription: "Invertir Audio: edita, analiza y sintetiza pistas de audio con vista previa y exportación directa.",
  category: 'audio',
  experienceKind: 'transformer',
  route: 'tool/reverse-audio',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./reverse-audio.component').then((m) => m.ReverseAudioComponent),
};

export const REVERSE_AUDIO_FEATURE: FeatureEntry = {
  definition: REVERSE_AUDIO_DEFINITION,
  manifest: REVERSE_AUDIO_MANIFEST,
};
