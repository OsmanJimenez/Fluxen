import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const DIFF_CHECKER_DEFINITION: ToolDefinition = {
  "id": "diff-checker",
  "name": "Diff Checker",
  "shortDescription": "Diff Checker 100% local en tu navegador sin subir datos a servidores.",
  "description": "Diff Checker 100% local en tu navegador sin subir datos a servidores.",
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
  "operationId": "diff-checker",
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
    "diff",
    "checker",
    "diff checker",
    "developer"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const DIFF_CHECKER_MANIFEST: FeatureManifest = {
  id: 'diff-checker',
  title: "Diff Checker",
  shortDescription: "Diff Checker 100% local en tu navegador sin subir datos a servidores.",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/diff-checker',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./diff-checker.component').then((m) => m.DiffCheckerComponent),
};

export const DIFF_CHECKER_FEATURE: FeatureEntry = {
  definition: DIFF_CHECKER_DEFINITION,
  manifest: DIFF_CHECKER_MANIFEST,
};
