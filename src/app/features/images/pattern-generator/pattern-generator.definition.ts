import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PATTERN_GENERATOR_DEFINITION: ToolDefinition = {
  "id": "pattern-generator",
  "name": "Patrón Generador",
  "shortDescription": "Patrón Generador: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "Patrón Generador: procesa y transforma imágenes con vista previa y exportación directa.",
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
  "operationId": "pattern-generator",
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
    "pattern",
    "generator",
    "pattern generator",
    "images"
  ]
};

export const PATTERN_GENERATOR_MANIFEST: FeatureManifest = {
  id: 'pattern-generator',
  title: "Patrón Generador",
  shortDescription: "Patrón Generador: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'generator',
  route: 'tool/pattern-generator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./pattern-generator.component').then((m) => m.PatternGeneratorComponent),
};

export const PATTERN_GENERATOR_FEATURE: FeatureEntry = {
  definition: PATTERN_GENERATOR_DEFINITION,
  manifest: PATTERN_GENERATOR_MANIFEST,
};
