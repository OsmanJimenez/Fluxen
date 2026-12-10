import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const YOUTUBE_BANNER_IMAGE_DEFINITION: ToolDefinition = {
  "id": "youtube-banner-image",
  "name": "YouTube Banner (2560×1440)",
  "shortDescription": "YouTube Banner (2560×1440): prepara gráficos y contenidos para redes sociales con vista previa y exportación directa.",
  "description": "YouTube Banner (2560×1440): prepara gráficos y contenidos para redes sociales con vista previa y exportación directa.",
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
  "operationId": "youtube-banner-image",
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
    "banner",
    "image",
    "youtube banner (2560×1440)",
    "social"
  ]
};

export const YOUTUBE_BANNER_IMAGE_MANIFEST: FeatureManifest = {
  id: 'youtube-banner-image',
  title: "YouTube Banner (2560×1440)",
  shortDescription: "YouTube Banner (2560×1440): prepara gráficos y contenidos para redes sociales con vista previa y exportación directa.",
  category: 'social',
  experienceKind: 'generator',
  route: 'tool/youtube-banner-image',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./youtube-banner-image.component').then((m) => m.YoutubeBannerImageComponent),
};

export const YOUTUBE_BANNER_IMAGE_FEATURE: FeatureEntry = {
  definition: YOUTUBE_BANNER_IMAGE_DEFINITION,
  manifest: YOUTUBE_BANNER_IMAGE_MANIFEST,
};
