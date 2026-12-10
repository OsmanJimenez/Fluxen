import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const VIDEO_TRIM_DEFINITION: ToolDefinition = {
  "id": "video-trim",
  "name": "Video Trim",
  "shortDescription": "Video Trim 100% local en tu navegador sin subir datos a servidores.",
  "description": "Video Trim 100% local en tu navegador sin subir datos a servidores.",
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
  title: "Video Trim",
  shortDescription: "Video Trim 100% local en tu navegador sin subir datos a servidores.",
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
