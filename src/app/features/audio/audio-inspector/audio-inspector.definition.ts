import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const AUDIO_INSPECTOR_DEFINITION: ToolDefinition = {
  "id": "audio-inspector",
  "name": "Audio Inspector",
  "shortDescription": "Audio Inspector: edita, analiza y sintetiza pistas de audio con vista previa y exportación directa.",
  "description": "Audio Inspector: edita, analiza y sintetiza pistas de audio con vista previa y exportación directa.",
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
  "operationId": "audio-inspector",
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
    "inspector",
    "audio inspector",
    "audio"
  ]
};

export const AUDIO_INSPECTOR_MANIFEST: FeatureManifest = {
  id: 'audio-inspector',
  title: "Audio Inspector",
  shortDescription: "Audio Inspector: edita, analiza y sintetiza pistas de audio con vista previa y exportación directa.",
  category: 'audio',
  experienceKind: 'transformer',
  route: 'tool/audio-inspector',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./audio-inspector.component').then((m) => m.AudioInspectorComponent),
};

export const AUDIO_INSPECTOR_FEATURE: FeatureEntry = {
  definition: AUDIO_INSPECTOR_DEFINITION,
  manifest: AUDIO_INSPECTOR_MANIFEST,
};
