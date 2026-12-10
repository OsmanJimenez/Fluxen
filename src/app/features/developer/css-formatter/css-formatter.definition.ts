import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const CSS_FORMATTER_DEFINITION: ToolDefinition = {
  "id": "css-formatter",
  "name": "CSS Formateador",
  "shortDescription": "CSS Formateador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "CSS Formateador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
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
  "operationId": "css-formatter",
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
    "formatter",
    "css formatter",
    "developer"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const CSS_FORMATTER_MANIFEST: FeatureManifest = {
  id: 'css-formatter',
  title: "CSS Formateador",
  shortDescription: "CSS Formateador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/css-formatter',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./css-formatter.component').then((m) => m.CssFormatterComponent),
};

export const CSS_FORMATTER_FEATURE: FeatureEntry = {
  definition: CSS_FORMATTER_DEFINITION,
  manifest: CSS_FORMATTER_MANIFEST,
};
