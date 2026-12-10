import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const INSTAGRAM_STORY_IMAGE_DEFINITION: ToolDefinition = {
  "id": "instagram-story-image",
  "name": "Instagram Story (1080×1920)",
  "shortDescription": "Image Instagram Story (1080×1920) Stories and Reels covers with safe areas",
  "description": "Image Instagram Story (1080×1920) Stories and Reels covers with safe areas",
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
  "operationId": "instagram-story-image",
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
    "instagram",
    "story",
    "image",
    "instagram story (1080×1920)",
    "social"
  ]
};

export const INSTAGRAM_STORY_IMAGE_MANIFEST: FeatureManifest = {
  id: 'instagram-story-image',
  title: "Instagram Story (1080×1920)",
  shortDescription: "Image Instagram Story (1080×1920) Stories and Reels covers with safe areas",
  category: 'social',
  experienceKind: 'generator',
  route: 'tool/instagram-story-image',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./instagram-story-image.component').then((m) => m.InstagramStoryImageComponent),
};

export const INSTAGRAM_STORY_IMAGE_FEATURE: FeatureEntry = {
  definition: INSTAGRAM_STORY_IMAGE_DEFINITION,
  manifest: INSTAGRAM_STORY_IMAGE_MANIFEST,
};
