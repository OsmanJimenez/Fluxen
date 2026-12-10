import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const VIDEO_TRIM_DEFINITION: ToolDefinition = {
  "id": "video-trim",
  "name": "Video Recortar",
  "shortDescription": "Video Recortar: edita, recorta y convierte archivos de video con vista previa y exportación directa.",
  "description": "Video Recortar: edita, recorta y convierte archivos de video con vista previa y exportación directa.",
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
  "operationId": "video-trim",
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
    "trim",
    "video trim",
    "video"
  ]
};

export const VIDEO_TRIM_MANIFEST: FeatureManifest = {
  id: 'video-trim',
  title: "Video Recortar",
  shortDescription: "Video Recortar: edita, recorta y convierte archivos de video con vista previa y exportación directa.",
  category: 'video',
  experienceKind: 'transformer',
  route: 'tool/video-trim',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./video-trim.component').then((m) => m.VideoTrimComponent),
};

export const VIDEO_TRIM_FEATURE: FeatureEntry = {
  definition: VIDEO_TRIM_DEFINITION,
  manifest: VIDEO_TRIM_MANIFEST,
};
