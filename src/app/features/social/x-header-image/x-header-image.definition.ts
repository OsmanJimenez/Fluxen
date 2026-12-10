import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const X_HEADER_IMAGE_DEFINITION: ToolDefinition = {
  "id": "x-header-image",
  "name": "X / Twitter Header (1500×500)",
  "shortDescription": "X / Twitter Header (1500×500): prepara gráficos y contenidos para redes sociales con vista previa y exportación directa.",
  "description": "X / Twitter Header (1500×500): prepara gráficos y contenidos para redes sociales con vista previa y exportación directa.",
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
  "operationId": "x-header-image",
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
    "header",
    "image",
    "x / twitter header (1500×500)",
    "social"
  ]
};

export const X_HEADER_IMAGE_MANIFEST: FeatureManifest = {
  id: 'x-header-image',
  title: "X / Twitter Header (1500×500)",
  shortDescription: "X / Twitter Header (1500×500): prepara gráficos y contenidos para redes sociales con vista previa y exportación directa.",
  category: 'social',
  experienceKind: 'generator',
  route: 'tool/x-header-image',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./x-header-image.component').then((m) => m.XHeaderImageComponent),
};

export const X_HEADER_IMAGE_FEATURE: FeatureEntry = {
  definition: X_HEADER_IMAGE_DEFINITION,
  manifest: X_HEADER_IMAGE_MANIFEST,
};
