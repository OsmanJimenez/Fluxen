import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const VIDEO_CROP_DEFINITION: ToolDefinition = {
  "id": "video-crop",
  "name": "Crop Video",
  "shortDescription": "Video Crop Video Crop to 1:1, 9:16, 4:5 or 16:9",
  "description": "Video Crop Video Crop to 1:1, 9:16, 4:5 or 16:9",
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
  title: "Crop Video",
  shortDescription: "Video Crop Video Crop to 1:1, 9:16, 4:5 or 16:9",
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
