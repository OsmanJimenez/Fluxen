import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const CONSTANT_CASE_DEFINITION: ToolDefinition = {
  "id": "constant-case",
  "name": "CONSTANT_CASE",
  "shortDescription": "CONSTANT_CASE: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "CONSTANT_CASE: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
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
  "operationId": "constant-case",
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
    "constant",
    "case",
    "constant_case",
    "developer"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const CONSTANT_CASE_MANIFEST: FeatureManifest = {
  id: 'constant-case',
  title: "CONSTANT_CASE",
  shortDescription: "CONSTANT_CASE: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/constant-case',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./constant-case.component').then((m) => m.ConstantCaseComponent),
};

export const CONSTANT_CASE_FEATURE: FeatureEntry = {
  definition: CONSTANT_CASE_DEFINITION,
  manifest: CONSTANT_CASE_MANIFEST,
};
