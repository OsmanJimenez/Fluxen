import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const OG_IMAGE_MAKER_DEFINITION: ToolDefinition = {
  "id": "og-image-maker",
  "name": "Open Graph Image (1200×630)",
  "shortDescription": "Image Open Graph Image (1200×630) Link-preview images for websites and blogs",
  "description": "Image Open Graph Image (1200×630) Link-preview images for websites and blogs",
  "category": "developer",
  "icon": "fx-dev",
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
  "operationId": "og-image-maker",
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
    "og",
    "image",
    "maker",
    "open graph image (1200×630)",
    "developer"
  ]
};

export const OG_IMAGE_MAKER_MANIFEST: FeatureManifest = {
  id: 'og-image-maker',
  title: "Open Graph Image (1200×630)",
  shortDescription: "Image Open Graph Image (1200×630) Link-preview images for websites and blogs",
  category: 'developer',
  experienceKind: 'generator',
  route: 'tool/og-image-maker',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./og-image-maker.component').then((m) => m.OgImageMakerComponent),
};

export const OG_IMAGE_MAKER_FEATURE: FeatureEntry = {
  definition: OG_IMAGE_MAKER_DEFINITION,
  manifest: OG_IMAGE_MAKER_MANIFEST,
};
