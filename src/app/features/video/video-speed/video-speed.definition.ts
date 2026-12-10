import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const VIDEO_SPEED_DEFINITION: ToolDefinition = {
  "id": "video-speed",
  "name": "Change Video Velocidad",
  "shortDescription": "Change Video Velocidad: edita, recorta y convierte archivos de video con vista previa y exportación directa.",
  "description": "Change Video Velocidad: edita, recorta y convierte archivos de video con vista previa y exportación directa.",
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
  "operationId": "video-speed",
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
    "video",
    "speed",
    "change video speed",
    "video"
  ]
};

export const VIDEO_SPEED_MANIFEST: FeatureManifest = {
  id: 'video-speed',
  title: "Change Video Velocidad",
  shortDescription: "Change Video Velocidad: edita, recorta y convierte archivos de video con vista previa y exportación directa.",
  category: 'video',
  experienceKind: 'transformer',
  route: 'tool/video-speed',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./video-speed.component').then((m) => m.VideoSpeedComponent),
};

export const VIDEO_SPEED_FEATURE: FeatureEntry = {
  definition: VIDEO_SPEED_DEFINITION,
  manifest: VIDEO_SPEED_MANIFEST,
};
