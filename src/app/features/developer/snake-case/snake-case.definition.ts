import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const SNAKE_CASE_DEFINITION: ToolDefinition = {
  "id": "snake-case",
  "name": "snake_case",
  "shortDescription": "snake_case: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "snake_case: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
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
  "operationId": "snake-case",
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
    "snake",
    "case",
    "snake_case",
    "developer"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const SNAKE_CASE_MANIFEST: FeatureManifest = {
  id: 'snake-case',
  title: "snake_case",
  shortDescription: "snake_case: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/snake-case',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./snake-case.component').then((m) => m.SnakeCaseComponent),
};

export const SNAKE_CASE_FEATURE: FeatureEntry = {
  definition: SNAKE_CASE_DEFINITION,
  manifest: SNAKE_CASE_MANIFEST,
};
