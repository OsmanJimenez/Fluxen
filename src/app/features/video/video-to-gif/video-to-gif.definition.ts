import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const VIDEO_TO_GIF_DEFINITION: ToolDefinition = {
  "id": "video-to-gif",
  "name": "Video a GIF",
  "shortDescription": "Video a GIF: edita, recorta y convierte archivos de video con vista previa y exportación directa.",
  "description": "Video a GIF: edita, recorta y convierte archivos de video con vista previa y exportación directa.",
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
  "operationId": "video-to-gif",
  "operationType": "transform",
  "fidelity": "lossy",
  "limitations": [
    "La conversión de video a GIF animado requiere un codificador GIF dedicado."
  ],
  "requiredCapabilities": [],
  "offlineCapable": true,
  "requiresExternalNetwork": false,
  "supportsBatch": true,
  "supportsCancel": true,
  "supportsRealProgress": true,
  "supportsPreview": true,
  "supportsPipeline": true,
  "availability": "blocked",
  "parameters": [],
  "keywords": [
    "video",
    "to",
    "gif",
    "video to gif",
    "video"
  ]
};

export const VIDEO_TO_GIF_MANIFEST: FeatureManifest = {
  id: 'video-to-gif',
  title: "Video a GIF",
  shortDescription: "Video a GIF: edita, recorta y convierte archivos de video con vista previa y exportación directa.",
  category: 'video',
  experienceKind: 'transformer',
  route: 'tool/video-to-gif',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./video-to-gif.component').then((m) => m.VideoToGifComponent),
};

export const VIDEO_TO_GIF_FEATURE: FeatureEntry = {
  definition: VIDEO_TO_GIF_DEFINITION,
  manifest: VIDEO_TO_GIF_MANIFEST,
};
