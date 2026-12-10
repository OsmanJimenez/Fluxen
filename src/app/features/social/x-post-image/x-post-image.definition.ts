import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const X_POST_IMAGE_DEFINITION: ToolDefinition = {
  "id": "x-post-image",
  "name": "X / Twitter Post Imagen (1600×900)",
  "shortDescription": "X / Twitter Post Imagen (1600×900): prepara gráficos y contenidos para redes sociales con vista previa y exportación directa.",
  "description": "X / Twitter Post Imagen (1600×900): prepara gráficos y contenidos para redes sociales con vista previa y exportación directa.",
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
  "operationId": "x-post-image",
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
    "x",
    "post",
    "image",
    "x / twitter post image (1600×900)",
    "social"
  ]
};

export const X_POST_IMAGE_MANIFEST: FeatureManifest = {
  id: 'x-post-image',
  title: "X / Twitter Post Imagen (1600×900)",
  shortDescription: "X / Twitter Post Imagen (1600×900): prepara gráficos y contenidos para redes sociales con vista previa y exportación directa.",
  category: 'social',
  experienceKind: 'generator',
  route: 'tool/x-post-image',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./x-post-image.component').then((m) => m.XPostImageComponent),
};

export const X_POST_IMAGE_FEATURE: FeatureEntry = {
  definition: X_POST_IMAGE_DEFINITION,
  manifest: X_POST_IMAGE_MANIFEST,
};
