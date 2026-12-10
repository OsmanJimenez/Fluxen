import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const GRADIENT_GENERATOR_DEFINITION: ToolDefinition = {
  "id": "gradient-generator",
  "name": "Gradiente Generador",
  "shortDescription": "Gradiente Generador: crea y ajusta estilos visuales, color y css con vista previa y exportación directa.",
  "description": "Gradiente Generador: crea y ajusta estilos visuales, color y css con vista previa y exportación directa.",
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
  "operationId": "gradient-generator",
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
    "gradient",
    "generator",
    "gradient generator",
    "design"
  ]
};

export const GRADIENT_GENERATOR_MANIFEST: FeatureManifest = {
  id: 'gradient-generator',
  title: "Gradiente Generador",
  shortDescription: "Gradiente Generador: crea y ajusta estilos visuales, color y css con vista previa y exportación directa.",
  category: 'design',
  experienceKind: 'generator',
  route: 'tool/gradient-generator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./gradient-generator.component').then((m) => m.GradientGeneratorComponent),
};

export const GRADIENT_GENERATOR_FEATURE: FeatureEntry = {
  definition: GRADIENT_GENERATOR_DEFINITION,
  manifest: GRADIENT_GENERATOR_MANIFEST,
};
