import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const JAVASCRIPT_PLAYGROUND_DEFINITION: ToolDefinition = {
  "id": "javascript-playground",
  "name": "JavaScript Laboratorio",
  "shortDescription": "JavaScript Laboratorio: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "JavaScript Laboratorio: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "category": "developer",
  "icon": "fx-dev",
  "archetype": "playground",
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
  "operationId": "javascript-playground",
  "operationType": "edit",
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
  "supportsPipeline": false,
  "availability": "available",
  "parameters": [],
  "keywords": [
    "javascript",
    "playground",
    "javascript playground",
    "developer"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const JAVASCRIPT_PLAYGROUND_MANIFEST: FeatureManifest = {
  id: 'javascript-playground',
  title: "JavaScript Laboratorio",
  shortDescription: "JavaScript Laboratorio: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'playground',
  route: 'tool/javascript-playground',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./javascript-playground.component').then((m) => m.JavascriptPlaygroundComponent),
};

export const JAVASCRIPT_PLAYGROUND_FEATURE: FeatureEntry = {
  definition: JAVASCRIPT_PLAYGROUND_DEFINITION,
  manifest: JAVASCRIPT_PLAYGROUND_MANIFEST,
};
