import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const DOT_CASE_DEFINITION: ToolDefinition = {
  "id": "dot-case",
  "name": "dot.case",
  "shortDescription": "dot.case: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "dot.case: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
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
  "operationId": "dot-case",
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
    "dot",
    "case",
    "dot.case",
    "developer"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const DOT_CASE_MANIFEST: FeatureManifest = {
  id: 'dot-case',
  title: "dot.case",
  shortDescription: "dot.case: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/dot-case',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./dot-case.component').then((m) => m.DotCaseComponent),
};

export const DOT_CASE_FEATURE: FeatureEntry = {
  definition: DOT_CASE_DEFINITION,
  manifest: DOT_CASE_MANIFEST,
};
