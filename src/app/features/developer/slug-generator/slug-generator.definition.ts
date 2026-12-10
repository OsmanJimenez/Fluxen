import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const SLUG_GENERATOR_DEFINITION: ToolDefinition = {
  "id": "slug-generator",
  "name": "Slug Generador",
  "shortDescription": "Slug Generador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "Slug Generador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "category": "developer",
  "icon": "fx-dev",
  "archetype": "text-transform",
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
  "operationId": "slug-generator",
  "operationType": "transform",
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
  "supportsPipeline": true,
  "availability": "available",
  "parameters": [],
  "keywords": [
    "slug",
    "generator",
    "slug generator",
    "developer"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const SLUG_GENERATOR_MANIFEST: FeatureManifest = {
  id: 'slug-generator',
  title: "Slug Generador",
  shortDescription: "Slug Generador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/slug-generator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./slug-generator.component').then((m) => m.SlugGeneratorComponent),
};

export const SLUG_GENERATOR_FEATURE: FeatureEntry = {
  definition: SLUG_GENERATOR_DEFINITION,
  manifest: SLUG_GENERATOR_MANIFEST,
};
