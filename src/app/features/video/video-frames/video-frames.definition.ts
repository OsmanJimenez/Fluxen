import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const VIDEO_FRAMES_DEFINITION: ToolDefinition = {
  "id": "video-frames",
  "name": "Video Fotograma Extractor",
  "shortDescription": "Video Fotograma Extractor: edita, recorta y convierte archivos de video con vista previa y exportación directa.",
  "description": "Video Fotograma Extractor: edita, recorta y convierte archivos de video con vista previa y exportación directa.",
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
  "operationId": "video-frames",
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
    "frames",
    "video frame extractor",
    "video"
  ]
};

export const VIDEO_FRAMES_MANIFEST: FeatureManifest = {
  id: 'video-frames',
  title: "Video Fotograma Extractor",
  shortDescription: "Video Fotograma Extractor: edita, recorta y convierte archivos de video con vista previa y exportación directa.",
  category: 'video',
  experienceKind: 'transformer',
  route: 'tool/video-frames',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./video-frames.component').then((m) => m.VideoFramesComponent),
};

export const VIDEO_FRAMES_FEATURE: FeatureEntry = {
  definition: VIDEO_FRAMES_DEFINITION,
  manifest: VIDEO_FRAMES_MANIFEST,
};
