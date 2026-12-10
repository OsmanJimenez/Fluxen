import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const STEREO_TO_MONO_DEFINITION: ToolDefinition = {
  "id": "stereo-to-mono",
  "name": "Stereo ↔ Mono",
  "shortDescription": "Stereo ↔ Mono: edita, analiza y sintetiza pistas de audio con vista previa y exportación directa.",
  "description": "Stereo ↔ Mono: edita, analiza y sintetiza pistas de audio con vista previa y exportación directa.",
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
  "operationId": "stereo-to-mono",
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
    "stereo",
    "to",
    "mono",
    "stereo ↔ mono",
    "audio"
  ]
};

export const STEREO_TO_MONO_MANIFEST: FeatureManifest = {
  id: 'stereo-to-mono',
  title: "Stereo ↔ Mono",
  shortDescription: "Stereo ↔ Mono: edita, analiza y sintetiza pistas de audio con vista previa y exportación directa.",
  category: 'audio',
  experienceKind: 'transformer',
  route: 'tool/stereo-to-mono',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./stereo-to-mono.component').then((m) => m.StereoToMonoComponent),
};

export const STEREO_TO_MONO_FEATURE: FeatureEntry = {
  definition: STEREO_TO_MONO_DEFINITION,
  manifest: STEREO_TO_MONO_MANIFEST,
};
