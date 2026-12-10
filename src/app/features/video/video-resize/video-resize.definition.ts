import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const VIDEO_RESIZE_DEFINITION: ToolDefinition = {
  "id": "video-resize",
  "name": "Redimensionar Video",
  "shortDescription": "Redimensionar Video: edita, recorta y convierte archivos de video con vista previa y exportación directa.",
  "description": "Redimensionar Video: edita, recorta y convierte archivos de video con vista previa y exportación directa.",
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
  "operationId": "video-resize",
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
    "resize",
    "resize video",
    "video"
  ]
};

export const VIDEO_RESIZE_MANIFEST: FeatureManifest = {
  id: 'video-resize',
  title: "Redimensionar Video",
  shortDescription: "Redimensionar Video: edita, recorta y convierte archivos de video con vista previa y exportación directa.",
  category: 'video',
  experienceKind: 'transformer',
  route: 'tool/video-resize',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./video-resize.component').then((m) => m.VideoResizeComponent),
};

export const VIDEO_RESIZE_FEATURE: FeatureEntry = {
  definition: VIDEO_RESIZE_DEFINITION,
  manifest: VIDEO_RESIZE_MANIFEST,
};
