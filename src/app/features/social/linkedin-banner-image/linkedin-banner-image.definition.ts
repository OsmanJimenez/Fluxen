import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const LINKEDIN_BANNER_IMAGE_DEFINITION: ToolDefinition = {
  "id": "linkedin-banner-image",
  "name": "LinkedIn Banner (1584×396)",
  "shortDescription": "LinkedIn Banner (1584×396): prepara gráficos y contenidos para redes sociales con vista previa y exportación directa.",
  "description": "LinkedIn Banner (1584×396): prepara gráficos y contenidos para redes sociales con vista previa y exportación directa.",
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
  "operationId": "linkedin-banner-image",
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
    "linkedin",
    "banner",
    "image",
    "linkedin banner (1584×396)",
    "social"
  ]
};

export const LINKEDIN_BANNER_IMAGE_MANIFEST: FeatureManifest = {
  id: 'linkedin-banner-image',
  title: "LinkedIn Banner (1584×396)",
  shortDescription: "LinkedIn Banner (1584×396): prepara gráficos y contenidos para redes sociales con vista previa y exportación directa.",
  category: 'social',
  experienceKind: 'generator',
  route: 'tool/linkedin-banner-image',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./linkedin-banner-image.component').then((m) => m.LinkedinBannerImageComponent),
};

export const LINKEDIN_BANNER_IMAGE_FEATURE: FeatureEntry = {
  definition: LINKEDIN_BANNER_IMAGE_DEFINITION,
  manifest: LINKEDIN_BANNER_IMAGE_MANIFEST,
};
