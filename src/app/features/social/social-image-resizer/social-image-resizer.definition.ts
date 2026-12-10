import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const SOCIAL_IMAGE_RESIZER_DEFINITION: ToolDefinition = {
  "id": "social-image-resizer",
  "name": "Social Image Resizer",
  "shortDescription": "Image Social Image Resizer Fit a photo to any platform size with safe areas",
  "description": "Image Social Image Resizer Fit a photo to any platform size with safe areas",
  "category": "social",
  "icon": "fx-social",
  "archetype": "generator",
  "inputFormats": [
    "text"
  ],
  "acceptAttribute": "*/*",
  "outputFormats": [
    "text"
  ],
  "minFiles": 0,
  "maxFiles": 1,
  "engineId": "design-social",
  "operationId": "social-image-resizer",
  "operationType": "generate",
  "fidelity": "lossless",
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
    "social",
    "image",
    "resizer",
    "social image resizer",
    "social"
  ]
};

export const SOCIAL_IMAGE_RESIZER_MANIFEST: FeatureManifest = {
  id: 'social-image-resizer',
  title: "Social Image Resizer",
  shortDescription: "Image Social Image Resizer Fit a photo to any platform size with safe areas",
  category: 'social',
  experienceKind: 'generator',
  route: 'tool/social-image-resizer',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./social-image-resizer.component').then((m) => m.SocialImageResizerComponent),
};

export const SOCIAL_IMAGE_RESIZER_FEATURE: FeatureEntry = {
  definition: SOCIAL_IMAGE_RESIZER_DEFINITION,
  manifest: SOCIAL_IMAGE_RESIZER_MANIFEST,
};
