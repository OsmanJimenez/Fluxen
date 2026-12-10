import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const GIT_BRANCH_NAME_DEFINITION: ToolDefinition = {
  "id": "git-branch-name",
  "name": "Git Nombre de rama Generador",
  "shortDescription": "Git Nombre de rama Generador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "Git Nombre de rama Generador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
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
  "operationId": "git-branch-name",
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
    "git",
    "branch",
    "name",
    "git branch name generator",
    "developer"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const GIT_BRANCH_NAME_MANIFEST: FeatureManifest = {
  id: 'git-branch-name',
  title: "Git Nombre de rama Generador",
  shortDescription: "Git Nombre de rama Generador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/git-branch-name',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./git-branch-name.component').then((m) => m.GitBranchNameComponent),
};

export const GIT_BRANCH_NAME_FEATURE: FeatureEntry = {
  definition: GIT_BRANCH_NAME_DEFINITION,
  manifest: GIT_BRANCH_NAME_MANIFEST,
};
