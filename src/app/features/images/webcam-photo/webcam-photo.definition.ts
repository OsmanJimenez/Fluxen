import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const WEBCAM_PHOTO_DEFINITION: ToolDefinition = {
  "id": "webcam-photo",
  "name": "Webcam Photo",
  "shortDescription": "Webcam Photo Take photos with your camera, with a countdown",
  "description": "Webcam Photo Take photos with your camera, with a countdown",
  "category": "images",
  "icon": "fx-image",
  "archetype": "recorder",
  "inputFormats": [
    "text"
  ],
  "acceptAttribute": ".png,.jpg,.jpeg,.webp,.avif,.bmp,.gif,.svg,image/*",
  "outputFormats": [
    "text"
  ],
  "minFiles": 0,
  "maxFiles": 1,
  "engineId": "media-capture",
  "operationId": "webcam-photo",
  "operationType": "record",
  "fidelity": "lossy",
  "limitations": [
    "Procesamiento 100 % local en tu dispositivo."
  ],
  "requiredCapabilities": [],
  "offlineCapable": true,
  "requiresExternalNetwork": false,
  "supportsBatch": false,
  "supportsCancel": true,
  "supportsRealProgress": false,
  "supportsPreview": true,
  "supportsPipeline": false,
  "availability": "available",
  "parameters": [],
  "keywords": [
    "webcam",
    "photo",
    "webcam photo",
    "images"
  ]
};

export const WEBCAM_PHOTO_MANIFEST: FeatureManifest = {
  id: 'webcam-photo',
  title: "Webcam Photo",
  shortDescription: "Webcam Photo Take photos with your camera, with a countdown",
  category: 'images',
  experienceKind: 'capturer',
  route: 'tool/webcam-photo',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./webcam-photo.component').then((m) => m.WebcamPhotoComponent),
};

export const WEBCAM_PHOTO_FEATURE: FeatureEntry = {
  definition: WEBCAM_PHOTO_DEFINITION,
  manifest: WEBCAM_PHOTO_MANIFEST,
};
