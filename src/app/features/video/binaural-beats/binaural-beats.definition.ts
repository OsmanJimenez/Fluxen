import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const BINAURAL_BEATS_DEFINITION: ToolDefinition = {
  "id": "binaural-beats",
  "name": "Binaural Beats",
  "shortDescription": "Binaural Beats: edita, recorta y convierte archivos de video con vista previa y exportación directa.",
  "description": "Binaural Beats: edita, recorta y convierte archivos de video con vista previa y exportación directa.",
  "category": "video",
  "icon": "fx-video",
  "archetype": "audio-synth",
  "inputFormats": [
    "text"
  ],
  "acceptAttribute": ".mp4,.webm,.mov,.mkv,video/*",
  "outputFormats": [
    "text"
  ],
  "minFiles": 0,
  "maxFiles": 1,
  "engineId": "web-audio",
  "operationId": "binaural-beats",
  "operationType": "generate",
  "fidelity": "lossy",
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
    "binaural",
    "beats",
    "binaural beats",
    "video"
  ]
};

export const BINAURAL_BEATS_MANIFEST: FeatureManifest = {
  id: 'binaural-beats',
  title: "Binaural Beats",
  shortDescription: "Binaural Beats: edita, recorta y convierte archivos de video con vista previa y exportación directa.",
  category: 'video',
  experienceKind: 'generator',
  route: 'tool/binaural-beats',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./binaural-beats.component').then((m) => m.BinauralBeatsComponent),
};

export const BINAURAL_BEATS_FEATURE: FeatureEntry = {
  definition: BINAURAL_BEATS_DEFINITION,
  manifest: BINAURAL_BEATS_MANIFEST,
};
