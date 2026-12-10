import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PASCAL_CASE_DEFINITION: ToolDefinition = {
  "id": "pascal-case",
  "name": "PascalCase",
  "shortDescription": "PascalCase: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "PascalCase: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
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
  "operationId": "pascal-case",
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
    "pascal",
    "case",
    "pascalcase",
    "developer"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const PASCAL_CASE_MANIFEST: FeatureManifest = {
  id: 'pascal-case',
  title: "PascalCase",
  shortDescription: "PascalCase: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/pascal-case',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./pascal-case.component').then((m) => m.PascalCaseComponent),
};

export const PASCAL_CASE_FEATURE: FeatureEntry = {
  definition: PASCAL_CASE_DEFINITION,
  manifest: PASCAL_CASE_MANIFEST,
};
