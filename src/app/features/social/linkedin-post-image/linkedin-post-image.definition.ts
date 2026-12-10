import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const LINKEDIN_POST_IMAGE_DEFINITION: ToolDefinition = {
  "id": "linkedin-post-image",
  "name": "LinkedIn Post (1200×627)",
  "shortDescription": "LinkedIn Post (1200×627): prepara gráficos y contenidos para redes sociales con vista previa y exportación directa.",
  "description": "LinkedIn Post (1200×627): prepara gráficos y contenidos para redes sociales con vista previa y exportación directa.",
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
  "operationId": "linkedin-post-image",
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
    "post",
    "image",
    "linkedin post (1200×627)",
    "social"
  ]
};

export const LINKEDIN_POST_IMAGE_MANIFEST: FeatureManifest = {
  id: 'linkedin-post-image',
  title: "LinkedIn Post (1200×627)",
  shortDescription: "LinkedIn Post (1200×627): prepara gráficos y contenidos para redes sociales con vista previa y exportación directa.",
  category: 'social',
  experienceKind: 'generator',
  route: 'tool/linkedin-post-image',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./linkedin-post-image.component').then((m) => m.LinkedinPostImageComponent),
};

export const LINKEDIN_POST_IMAGE_FEATURE: FeatureEntry = {
  definition: LINKEDIN_POST_IMAGE_DEFINITION,
  manifest: LINKEDIN_POST_IMAGE_MANIFEST,
};
