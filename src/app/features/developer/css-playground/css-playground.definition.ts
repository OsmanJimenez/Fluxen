import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const CSS_PLAYGROUND_DEFINITION: ToolDefinition = {
  "id": "css-playground",
  "name": "CSS Laboratorio",
  "shortDescription": "CSS Laboratorio: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "CSS Laboratorio: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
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
  "operationId": "css-playground",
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
    "css",
    "playground",
    "css playground",
    "developer"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const CSS_PLAYGROUND_MANIFEST: FeatureManifest = {
  id: 'css-playground',
  title: "CSS Laboratorio",
  shortDescription: "CSS Laboratorio: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'playground',
  route: 'tool/css-playground',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./css-playground.component').then((m) => m.CssPlaygroundComponent),
};

export const CSS_PLAYGROUND_FEATURE: FeatureEntry = {
  definition: CSS_PLAYGROUND_DEFINITION,
  manifest: CSS_PLAYGROUND_MANIFEST,
};
