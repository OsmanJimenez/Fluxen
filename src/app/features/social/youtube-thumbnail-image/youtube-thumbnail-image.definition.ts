import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const YOUTUBE_THUMBNAIL_IMAGE_DEFINITION: ToolDefinition = {
  "id": "youtube-thumbnail-image",
  "name": "YouTube Miniatura (1280×720)",
  "shortDescription": "YouTube Miniatura (1280×720): prepara gráficos y contenidos para redes sociales con vista previa y exportación directa.",
  "description": "YouTube Miniatura (1280×720): prepara gráficos y contenidos para redes sociales con vista previa y exportación directa.",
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
  "operationId": "youtube-thumbnail-image",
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
    "youtube",
    "thumbnail",
    "image",
    "youtube thumbnail (1280×720)",
    "social"
  ]
};

export const YOUTUBE_THUMBNAIL_IMAGE_MANIFEST: FeatureManifest = {
  id: 'youtube-thumbnail-image',
  title: "YouTube Miniatura (1280×720)",
  shortDescription: "YouTube Miniatura (1280×720): prepara gráficos y contenidos para redes sociales con vista previa y exportación directa.",
  category: 'social',
  experienceKind: 'generator',
  route: 'tool/youtube-thumbnail-image',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./youtube-thumbnail-image.component').then((m) => m.YoutubeThumbnailImageComponent),
};

export const YOUTUBE_THUMBNAIL_IMAGE_FEATURE: FeatureEntry = {
  definition: YOUTUBE_THUMBNAIL_IMAGE_DEFINITION,
  manifest: YOUTUBE_THUMBNAIL_IMAGE_MANIFEST,
};
