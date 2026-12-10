import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const LOREM_IPSUM_DEFINITION: ToolDefinition = {
  "id": "lorem-ipsum",
  "name": "Lorem Ipsum",
  "shortDescription": "Lorem Ipsum: analiza, limpia y transforma texto con vista previa y exportación directa.",
  "description": "Lorem Ipsum: analiza, limpia y transforma texto con vista previa y exportación directa.",
  "category": "text",
  "icon": "fx-text",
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
  "engineId": "dev-text",
  "operationId": "lorem-ipsum",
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
    "lorem",
    "ipsum",
    "lorem ipsum",
    "text"
  ]
};

export const LOREM_IPSUM_MANIFEST: FeatureManifest = {
  id: 'lorem-ipsum',
  title: "Lorem Ipsum",
  shortDescription: "Lorem Ipsum: analiza, limpia y transforma texto con vista previa y exportación directa.",
  category: 'text',
  experienceKind: 'generator',
  route: 'tool/lorem-ipsum',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./lorem-ipsum.component').then((m) => m.LoremIpsumComponent),
};

export const LOREM_IPSUM_FEATURE: FeatureEntry = {
  definition: LOREM_IPSUM_DEFINITION,
  manifest: LOREM_IPSUM_MANIFEST,
};
