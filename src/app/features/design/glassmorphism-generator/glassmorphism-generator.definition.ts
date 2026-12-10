import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const GLASSMORPHISM_GENERATOR_DEFINITION: ToolDefinition = {
  "id": "glassmorphism-generator",
  "name": "Glassmorphism Generador",
  "shortDescription": "Glassmorphism Generador: crea y ajusta estilos visuales, color y css con vista previa y exportación directa.",
  "description": "Glassmorphism Generador: crea y ajusta estilos visuales, color y css con vista previa y exportación directa.",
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
  "operationId": "glassmorphism-generator",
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
    "glassmorphism",
    "generator",
    "glassmorphism generator",
    "design"
  ]
};

export const GLASSMORPHISM_GENERATOR_MANIFEST: FeatureManifest = {
  id: 'glassmorphism-generator',
  title: "Glassmorphism Generador",
  shortDescription: "Glassmorphism Generador: crea y ajusta estilos visuales, color y css con vista previa y exportación directa.",
  category: 'design',
  experienceKind: 'generator',
  route: 'tool/glassmorphism-generator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./glassmorphism-generator.component').then((m) => m.GlassmorphismGeneratorComponent),
};

export const GLASSMORPHISM_GENERATOR_FEATURE: FeatureEntry = {
  definition: GLASSMORPHISM_GENERATOR_DEFINITION,
  manifest: GLASSMORPHISM_GENERATOR_MANIFEST,
};
