import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const CSS_PATTERN_GENERATOR_DEFINITION: ToolDefinition = {
  "id": "css-pattern-generator",
  "name": "CSS Patrón Generador",
  "shortDescription": "CSS Patrón Generador: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "CSS Patrón Generador: procesa y transforma imágenes con vista previa y exportación directa.",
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
  "operationId": "css-pattern-generator",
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
    "css",
    "pattern",
    "generator",
    "css pattern generator",
    "images"
  ]
};

export const CSS_PATTERN_GENERATOR_MANIFEST: FeatureManifest = {
  id: 'css-pattern-generator',
  title: "CSS Patrón Generador",
  shortDescription: "CSS Patrón Generador: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'generator',
  route: 'tool/css-pattern-generator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./css-pattern-generator.component').then((m) => m.CssPatternGeneratorComponent),
};

export const CSS_PATTERN_GENERATOR_FEATURE: FeatureEntry = {
  definition: CSS_PATTERN_GENERATOR_DEFINITION,
  manifest: CSS_PATTERN_GENERATOR_MANIFEST,
};
