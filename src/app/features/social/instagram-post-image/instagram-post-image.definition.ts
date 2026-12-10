import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const INSTAGRAM_POST_IMAGE_DEFINITION: ToolDefinition = {
  "id": "instagram-post-image",
  "name": "Instagram Post (1080×1080)",
  "shortDescription": "Instagram Post (1080×1080): prepara gráficos y contenidos para redes sociales con vista previa y exportación directa.",
  "description": "Instagram Post (1080×1080): prepara gráficos y contenidos para redes sociales con vista previa y exportación directa.",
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
  "operationId": "instagram-post-image",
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
    "post",
    "image",
    "instagram post (1080×1080)",
    "social"
  ]
};

export const INSTAGRAM_POST_IMAGE_MANIFEST: FeatureManifest = {
  id: 'instagram-post-image',
  title: "Instagram Post (1080×1080)",
  shortDescription: "Instagram Post (1080×1080): prepara gráficos y contenidos para redes sociales con vista previa y exportación directa.",
  category: 'social',
  experienceKind: 'generator',
  route: 'tool/instagram-post-image',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./instagram-post-image.component').then((m) => m.InstagramPostImageComponent),
};

export const INSTAGRAM_POST_IMAGE_FEATURE: FeatureEntry = {
  definition: INSTAGRAM_POST_IMAGE_DEFINITION,
  manifest: INSTAGRAM_POST_IMAGE_MANIFEST,
};
