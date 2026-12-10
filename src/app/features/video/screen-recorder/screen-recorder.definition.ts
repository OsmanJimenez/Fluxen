import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const SCREEN_RECORDER_DEFINITION: ToolDefinition = {
  "id": "screen-recorder",
  "name": "Pantalla Grabador",
  "shortDescription": "Pantalla Grabador: edita, recorta y convierte archivos de video con vista previa y exportación directa.",
  "description": "Pantalla Grabador: edita, recorta y convierte archivos de video con vista previa y exportación directa.",
  "category": "video",
  "icon": "fx-video",
  "archetype": "recorder",
  "inputFormats": [
    "text"
  ],
  "acceptAttribute": ".mp4,.webm,.mov,.mkv,video/*",
  "outputFormats": [
    "text"
  ],
  "minFiles": 0,
  "maxFiles": 1,
  "engineId": "media-capture",
  "operationId": "screen-recorder",
  "operationType": "record",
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
    "screen",
    "recorder",
    "screen recorder",
    "video"
  ]
};

export const SCREEN_RECORDER_MANIFEST: FeatureManifest = {
  id: 'screen-recorder',
  title: "Pantalla Grabador",
  shortDescription: "Pantalla Grabador: edita, recorta y convierte archivos de video con vista previa y exportación directa.",
  category: 'video',
  experienceKind: 'capturer',
  route: 'tool/screen-recorder',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./screen-recorder.component').then((m) => m.ScreenRecorderComponent),
};

export const SCREEN_RECORDER_FEATURE: FeatureEntry = {
  definition: SCREEN_RECORDER_DEFINITION,
  manifest: SCREEN_RECORDER_MANIFEST,
};
