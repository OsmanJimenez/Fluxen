import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const CSS_NOISE_GENERATOR_DEFINITION: ToolDefinition = {
  "id": "css-noise-generator",
  "name": "CSS Noise Generador",
  "shortDescription": "CSS Noise Generador: crea y ajusta estilos visuales, color y css con vista previa y exportación directa.",
  "description": "CSS Noise Generador: crea y ajusta estilos visuales, color y css con vista previa y exportación directa.",
  "category": "design",
  "icon": "fx-design",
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
  "operationId": "css-noise-generator",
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
    "css",
    "noise",
    "generator",
    "css noise generator",
    "design"
  ]
};

export const CSS_NOISE_GENERATOR_MANIFEST: FeatureManifest = {
  id: 'css-noise-generator',
  title: "CSS Noise Generador",
  shortDescription: "CSS Noise Generador: crea y ajusta estilos visuales, color y css con vista previa y exportación directa.",
  category: 'design',
  experienceKind: 'generator',
  route: 'tool/css-noise-generator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./css-noise-generator.component').then((m) => m.CssNoiseGeneratorComponent),
};

export const CSS_NOISE_GENERATOR_FEATURE: FeatureEntry = {
  definition: CSS_NOISE_GENERATOR_DEFINITION,
  manifest: CSS_NOISE_GENERATOR_MANIFEST,
};
