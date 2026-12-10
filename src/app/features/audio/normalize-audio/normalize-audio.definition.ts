import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const NORMALIZE_AUDIO_DEFINITION: ToolDefinition = {
  "id": "normalize-audio",
  "name": "Normalize Audio",
  "shortDescription": "Normalize Audio: edita, analiza y sintetiza pistas de audio con vista previa y exportación directa.",
  "description": "Normalize Audio: edita, analiza y sintetiza pistas de audio con vista previa y exportación directa.",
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
  "operationId": "normalize-audio",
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
    "normalize",
    "audio",
    "normalize audio",
    "audio"
  ]
};

export const NORMALIZE_AUDIO_MANIFEST: FeatureManifest = {
  id: 'normalize-audio',
  title: "Normalize Audio",
  shortDescription: "Normalize Audio: edita, analiza y sintetiza pistas de audio con vista previa y exportación directa.",
  category: 'audio',
  experienceKind: 'transformer',
  route: 'tool/normalize-audio',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./normalize-audio.component').then((m) => m.NormalizeAudioComponent),
};

export const NORMALIZE_AUDIO_FEATURE: FeatureEntry = {
  definition: NORMALIZE_AUDIO_DEFINITION,
  manifest: NORMALIZE_AUDIO_MANIFEST,
};
