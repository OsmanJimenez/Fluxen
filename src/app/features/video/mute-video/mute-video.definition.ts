import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const MUTE_VIDEO_DEFINITION: ToolDefinition = {
  "id": "mute-video",
  "name": "Eliminar Audio from Video",
  "shortDescription": "Eliminar Audio from Video: edita, recorta y convierte archivos de video con vista previa y exportación directa.",
  "description": "Eliminar Audio from Video: edita, recorta y convierte archivos de video con vista previa y exportación directa.",
  "category": "video",
  "icon": "fx-video",
  "archetype": "file-workspace",
  "inputFormats": [
    "*"
  ],
  "acceptAttribute": ".mp4,.webm,.mov,.mkv,video/*",
  "outputFormats": [
    "bin"
  ],
  "minFiles": 1,
  "maxFiles": 20,
  "engineId": "mediabunny",
  "operationId": "mute-video",
  "operationType": "transform",
  "fidelity": "lossy",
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
    "mute",
    "video",
    "remove audio from video",
    "video"
  ]
};

export const MUTE_VIDEO_MANIFEST: FeatureManifest = {
  id: 'mute-video',
  title: "Eliminar Audio from Video",
  shortDescription: "Eliminar Audio from Video: edita, recorta y convierte archivos de video con vista previa y exportación directa.",
  category: 'video',
  experienceKind: 'transformer',
  route: 'tool/mute-video',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./mute-video.component').then((m) => m.MuteVideoComponent),
};

export const MUTE_VIDEO_FEATURE: FeatureEntry = {
  definition: MUTE_VIDEO_DEFINITION,
  manifest: MUTE_VIDEO_MANIFEST,
};
