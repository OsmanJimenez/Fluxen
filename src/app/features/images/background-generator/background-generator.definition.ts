import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const BACKGROUND_GENERATOR_DEFINITION: ToolDefinition = {
  "id": "background-generator",
  "name": "Fondo Generador",
  "shortDescription": "Fondo Generador: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "Fondo Generador: procesa y transforma imágenes con vista previa y exportación directa.",
  "category": "images",
  "icon": "fx-image",
  "archetype": "generator",
  "inputFormats": [
    "text"
  ],
  "acceptAttribute": ".png,.jpg,.jpeg,.webp,.avif,.bmp,.gif,.svg,image/*",
  "outputFormats": [
    "text"
  ],
  "minFiles": 0,
  "maxFiles": 1,
  "engineId": "design-social",
  "operationId": "background-generator",
  "operationType": "generate",
  "fidelity": "lossy",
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
    "background",
    "generator",
    "background generator",
    "images"
  ]
};

export const BACKGROUND_GENERATOR_MANIFEST: FeatureManifest = {
  id: 'background-generator',
  title: "Fondo Generador",
  shortDescription: "Fondo Generador: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'generator',
  route: 'tool/background-generator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./background-generator.component').then((m) => m.BackgroundGeneratorComponent),
};

export const BACKGROUND_GENERATOR_FEATURE: FeatureEntry = {
  definition: BACKGROUND_GENERATOR_DEFINITION,
  manifest: BACKGROUND_GENERATOR_MANIFEST,
};
