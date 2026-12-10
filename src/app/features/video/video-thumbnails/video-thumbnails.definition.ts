import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const VIDEO_THUMBNAILS_DEFINITION: ToolDefinition = {
  "id": "video-thumbnails",
  "name": "Video Miniaturas",
  "shortDescription": "Video Miniaturas: edita, recorta y convierte archivos de video con vista previa y exportación directa.",
  "description": "Video Miniaturas: edita, recorta y convierte archivos de video con vista previa y exportación directa.",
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
  "operationId": "video-thumbnails",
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
    "thumbnails",
    "video thumbnails",
    "video"
  ]
};

export const VIDEO_THUMBNAILS_MANIFEST: FeatureManifest = {
  id: 'video-thumbnails',
  title: "Video Miniaturas",
  shortDescription: "Video Miniaturas: edita, recorta y convierte archivos de video con vista previa y exportación directa.",
  category: 'video',
  experienceKind: 'transformer',
  route: 'tool/video-thumbnails',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./video-thumbnails.component').then((m) => m.VideoThumbnailsComponent),
};

export const VIDEO_THUMBNAILS_FEATURE: FeatureEntry = {
  definition: VIDEO_THUMBNAILS_DEFINITION,
  manifest: VIDEO_THUMBNAILS_MANIFEST,
};
