import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const VIDEO_CROP_DEFINITION: ToolDefinition = {
  "id": "video-crop",
  "name": "Recortar Video",
  "shortDescription": "Recortar Video: edita, recorta y convierte archivos de video con vista previa y exportación directa.",
  "description": "Recortar Video: edita, recorta y convierte archivos de video con vista previa y exportación directa.",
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
  "operationId": "video-crop",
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
    "crop",
    "crop video",
    "video"
  ]
};

export const VIDEO_CROP_MANIFEST: FeatureManifest = {
  id: 'video-crop',
  title: "Recortar Video",
  shortDescription: "Recortar Video: edita, recorta y convierte archivos de video con vista previa y exportación directa.",
  category: 'video',
  experienceKind: 'transformer',
  route: 'tool/video-crop',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./video-crop.component').then((m) => m.VideoCropComponent),
};

export const VIDEO_CROP_FEATURE: FeatureEntry = {
  definition: VIDEO_CROP_DEFINITION,
  manifest: VIDEO_CROP_MANIFEST,
};
