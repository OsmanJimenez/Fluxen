import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const NEUMORPHISM_GENERATOR_DEFINITION: ToolDefinition = {
  "id": "neumorphism-generator",
  "name": "Neumorphism Generador",
  "shortDescription": "Neumorphism Generador: crea y ajusta estilos visuales, color y css con vista previa y exportación directa.",
  "description": "Neumorphism Generador: crea y ajusta estilos visuales, color y css con vista previa y exportación directa.",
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
  "operationId": "neumorphism-generator",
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
    "neumorphism",
    "generator",
    "neumorphism generator",
    "design"
  ]
};

export const NEUMORPHISM_GENERATOR_MANIFEST: FeatureManifest = {
  id: 'neumorphism-generator',
  title: "Neumorphism Generador",
  shortDescription: "Neumorphism Generador: crea y ajusta estilos visuales, color y css con vista previa y exportación directa.",
  category: 'design',
  experienceKind: 'generator',
  route: 'tool/neumorphism-generator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./neumorphism-generator.component').then((m) => m.NeumorphismGeneratorComponent),
};

export const NEUMORPHISM_GENERATOR_FEATURE: FeatureEntry = {
  definition: NEUMORPHISM_GENERATOR_DEFINITION,
  manifest: NEUMORPHISM_GENERATOR_MANIFEST,
};
