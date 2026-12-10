import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const CSS_MINIFIER_DEFINITION: ToolDefinition = {
  "id": "css-minifier",
  "name": "CSS Minificador",
  "shortDescription": "CSS Minificador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "CSS Minificador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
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
  "operationId": "css-minifier",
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
    "css",
    "minifier",
    "css minifier",
    "developer"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const CSS_MINIFIER_MANIFEST: FeatureManifest = {
  id: 'css-minifier',
  title: "CSS Minificador",
  shortDescription: "CSS Minificador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/css-minifier',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./css-minifier.component').then((m) => m.CssMinifierComponent),
};

export const CSS_MINIFIER_FEATURE: FeatureEntry = {
  definition: CSS_MINIFIER_DEFINITION,
  manifest: CSS_MINIFIER_MANIFEST,
};
