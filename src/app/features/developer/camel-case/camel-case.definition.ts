import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const CAMEL_CASE_DEFINITION: ToolDefinition = {
  "id": "camel-case",
  "name": "camelCase",
  "shortDescription": "camelCase: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "camelCase: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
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
  "operationId": "camel-case",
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
    "camel",
    "case",
    "camelcase",
    "developer"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const CAMEL_CASE_MANIFEST: FeatureManifest = {
  id: 'camel-case',
  title: "camelCase",
  shortDescription: "camelCase: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/camel-case',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./camel-case.component').then((m) => m.CamelCaseComponent),
};

export const CAMEL_CASE_FEATURE: FeatureEntry = {
  definition: CAMEL_CASE_DEFINITION,
  manifest: CAMEL_CASE_MANIFEST,
};
