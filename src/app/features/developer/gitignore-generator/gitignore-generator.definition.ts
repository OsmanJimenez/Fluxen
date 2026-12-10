import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const GITIGNORE_GENERATOR_DEFINITION: ToolDefinition = {
  "id": "gitignore-generator",
  "name": "Gitignore Generador",
  "shortDescription": "Gitignore Generador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "Gitignore Generador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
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
  "operationId": "gitignore-generator",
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
    "gitignore",
    "generator",
    "gitignore generator",
    "developer"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const GITIGNORE_GENERATOR_MANIFEST: FeatureManifest = {
  id: 'gitignore-generator',
  title: "Gitignore Generador",
  shortDescription: "Gitignore Generador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/gitignore-generator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./gitignore-generator.component').then((m) => m.GitignoreGeneratorComponent),
};

export const GITIGNORE_GENERATOR_FEATURE: FeatureEntry = {
  definition: GITIGNORE_GENERATOR_DEFINITION,
  manifest: GITIGNORE_GENERATOR_MANIFEST,
};
