import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const HALFTONE_GENERATOR_DEFINITION: ToolDefinition = {
  "id": "halftone-generator",
  "name": "Halftone Generador",
  "shortDescription": "Halftone Generador: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "Halftone Generador: procesa y transforma imágenes con vista previa y exportación directa.",
  "category": "images",
  "icon": "fx-image",
  "archetype": "file-workspace",
  "inputFormats": [
    "png",
    "jpg",
    "webp"
  ],
  "acceptAttribute": ".png,.jpg,.jpeg,.webp,.avif,.bmp,.gif,.svg,image/*",
  "outputFormats": [
    "png"
  ],
  "minFiles": 1,
  "maxFiles": 20,
  "engineId": "native-canvas",
  "operationId": "halftone-generator",
  "operationType": "transform",
  "fidelity": "lossy",
  "limitations": [
    "Procesamiento 100 % local en tu dispositivo."
  ],
  "requiredCapabilities": [],
  "offlineCapable": true,
  "requiresExternalNetwork": false,
  "supportsBatch": true,
  "supportsCancel": true,
  "supportsRealProgress": true,
  "supportsPreview": true,
  "supportsPipeline": true,
  "availability": "available",
  "parameters": [],
  "keywords": [
    "halftone",
    "generator",
    "halftone generator",
    "images"
  ]
};

export const HALFTONE_GENERATOR_MANIFEST: FeatureManifest = {
  id: 'halftone-generator',
  title: "Halftone Generador",
  shortDescription: "Halftone Generador: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/halftone-generator',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./halftone-generator.component').then((m) => m.HalftoneGeneratorComponent),
};

export const HALFTONE_GENERATOR_FEATURE: FeatureEntry = {
  definition: HALFTONE_GENERATOR_DEFINITION,
  manifest: HALFTONE_GENERATOR_MANIFEST,
};
