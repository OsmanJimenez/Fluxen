import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const VIDEO_INSPECTOR_DEFINITION: ToolDefinition = {
  "id": "video-inspector",
  "name": "Video Metadata",
  "shortDescription": "Video Metadata: edita, recorta y convierte archivos de video con vista previa y exportación directa.",
  "description": "Video Metadata: edita, recorta y convierte archivos de video con vista previa y exportación directa.",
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
  "operationId": "video-inspector",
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
    "inspector",
    "video metadata",
    "video"
  ]
};

export const VIDEO_INSPECTOR_MANIFEST: FeatureManifest = {
  id: 'video-inspector',
  title: "Video Metadata",
  shortDescription: "Video Metadata: edita, recorta y convierte archivos de video con vista previa y exportación directa.",
  category: 'video',
  experienceKind: 'transformer',
  route: 'tool/video-inspector',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./video-inspector.component').then((m) => m.VideoInspectorComponent),
};

export const VIDEO_INSPECTOR_FEATURE: FeatureEntry = {
  definition: VIDEO_INSPECTOR_DEFINITION,
  manifest: VIDEO_INSPECTOR_MANIFEST,
};
