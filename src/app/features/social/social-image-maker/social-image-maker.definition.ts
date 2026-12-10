import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const SOCIAL_IMAGE_MAKER_DEFINITION: ToolDefinition = {
  "id": "social-image-maker",
  "name": "Social Image Maker",
  "shortDescription": "Social Image Maker 100% local en tu navegador sin subir datos a servidores.",
  "description": "Social Image Maker 100% local en tu navegador sin subir datos a servidores.",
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
  "operationId": "social-image-maker",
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
    "maker",
    "social image maker",
    "social"
  ]
};

export const SOCIAL_IMAGE_MAKER_MANIFEST: FeatureManifest = {
  id: 'social-image-maker',
  title: "Social Image Maker",
  shortDescription: "Social Image Maker 100% local en tu navegador sin subir datos a servidores.",
  category: 'social',
  experienceKind: 'generator',
  route: 'tool/social-image-maker',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./social-image-maker.component').then((m) => m.SocialImageMakerComponent),
};

export const SOCIAL_IMAGE_MAKER_FEATURE: FeatureEntry = {
  definition: SOCIAL_IMAGE_MAKER_DEFINITION,
  manifest: SOCIAL_IMAGE_MAKER_MANIFEST,
};
