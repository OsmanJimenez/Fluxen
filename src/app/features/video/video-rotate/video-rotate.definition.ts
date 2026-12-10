import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const VIDEO_ROTATE_DEFINITION: ToolDefinition = {
  "id": "video-rotate",
  "name": "Rotar / Voltear Video",
  "shortDescription": "Rotar / Voltear Video: edita, recorta y convierte archivos de video con vista previa y exportación directa.",
  "description": "Rotar / Voltear Video: edita, recorta y convierte archivos de video con vista previa y exportación directa.",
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
  "operationId": "video-rotate",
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
    "rotate",
    "rotate / flip video",
    "video"
  ]
};

export const VIDEO_ROTATE_MANIFEST: FeatureManifest = {
  id: 'video-rotate',
  title: "Rotar / Voltear Video",
  shortDescription: "Rotar / Voltear Video: edita, recorta y convierte archivos de video con vista previa y exportación directa.",
  category: 'video',
  experienceKind: 'transformer',
  route: 'tool/video-rotate',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./video-rotate.component').then((m) => m.VideoRotateComponent),
};

export const VIDEO_ROTATE_FEATURE: FeatureEntry = {
  definition: VIDEO_ROTATE_DEFINITION,
  manifest: VIDEO_ROTATE_MANIFEST,
};
