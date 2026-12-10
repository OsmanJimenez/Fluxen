import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const CONVENTIONAL_COMMIT_DEFINITION: ToolDefinition = {
  "id": "conventional-commit",
  "name": "Conventional Commit Constructor",
  "shortDescription": "Conventional Commit Constructor: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "Conventional Commit Constructor: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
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
  "operationId": "conventional-commit",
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
    "conventional",
    "commit",
    "conventional commit builder",
    "developer"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const CONVENTIONAL_COMMIT_MANIFEST: FeatureManifest = {
  id: 'conventional-commit',
  title: "Conventional Commit Constructor",
  shortDescription: "Conventional Commit Constructor: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/conventional-commit',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./conventional-commit.component').then((m) => m.ConventionalCommitComponent),
};

export const CONVENTIONAL_COMMIT_FEATURE: FeatureEntry = {
  definition: CONVENTIONAL_COMMIT_DEFINITION,
  manifest: CONVENTIONAL_COMMIT_MANIFEST,
};
