import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const CLAMP_GENERATOR_DEFINITION: ToolDefinition = {
  "id": "clamp-generator",
  "name": "CSS clamp() Generador",
  "shortDescription": "CSS clamp() Generador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "CSS clamp() Generador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "category": "developer",
  "icon": "fx-dev",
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
  "operationId": "clamp-generator",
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
    "clamp",
    "generator",
    "css clamp() generator",
    "developer"
  ]
};

export const CLAMP_GENERATOR_MANIFEST: FeatureManifest = {
  id: 'clamp-generator',
  title: "CSS clamp() Generador",
  shortDescription: "CSS clamp() Generador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'generator',
  route: 'tool/clamp-generator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./clamp-generator.component').then((m) => m.ClampGeneratorComponent),
};

export const CLAMP_GENERATOR_FEATURE: FeatureEntry = {
  definition: CLAMP_GENERATOR_DEFINITION,
  manifest: CLAMP_GENERATOR_MANIFEST,
};
