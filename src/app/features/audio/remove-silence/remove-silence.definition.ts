import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const REMOVE_SILENCE_DEFINITION: ToolDefinition = {
  "id": "remove-silence",
  "name": "Eliminar Silencio",
  "shortDescription": "Eliminar Silencio: edita, analiza y sintetiza pistas de audio con vista previa y exportación directa.",
  "description": "Eliminar Silencio: edita, analiza y sintetiza pistas de audio con vista previa y exportación directa.",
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
  "operationId": "remove-silence",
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
    "remove",
    "silence",
    "remove silence",
    "audio"
  ]
};

export const REMOVE_SILENCE_MANIFEST: FeatureManifest = {
  id: 'remove-silence',
  title: "Eliminar Silencio",
  shortDescription: "Eliminar Silencio: edita, analiza y sintetiza pistas de audio con vista previa y exportación directa.",
  category: 'audio',
  experienceKind: 'transformer',
  route: 'tool/remove-silence',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./remove-silence.component').then((m) => m.RemoveSilenceComponent),
};

export const REMOVE_SILENCE_FEATURE: FeatureEntry = {
  definition: REMOVE_SILENCE_DEFINITION,
  manifest: REMOVE_SILENCE_MANIFEST,
};
