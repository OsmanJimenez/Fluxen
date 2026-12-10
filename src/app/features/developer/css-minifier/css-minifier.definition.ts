import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const CSS_MINIFIER_DEFINITION: ToolDefinition = {
  "id": "css-minifier",
  "name": "CSS Minifier",
  "shortDescription": "CSS Minifier Smaller CSS with strings and comments handled safely",
  "description": "CSS Minifier Smaller CSS with strings and comments handled safely",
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
  title: "CSS Minifier",
  shortDescription: "CSS Minifier Smaller CSS with strings and comments handled safely",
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
