import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const HTML_FORMATTER_DEFINITION: ToolDefinition = {
  "id": "html-formatter",
  "name": "HTML Formateador",
  "shortDescription": "HTML Formateador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "HTML Formateador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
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
  "operationId": "html-formatter",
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
    "html",
    "formatter",
    "html formatter",
    "developer"
  ],
  "sampleInput": "<h1>Fluxen</h1><p>Suite <strong>local</strong> de herramientas.</p>"
};

export const HTML_FORMATTER_MANIFEST: FeatureManifest = {
  id: 'html-formatter',
  title: "HTML Formateador",
  shortDescription: "HTML Formateador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/html-formatter',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./html-formatter.component').then((m) => m.HtmlFormatterComponent),
};

export const HTML_FORMATTER_FEATURE: FeatureEntry = {
  definition: HTML_FORMATTER_DEFINITION,
  manifest: HTML_FORMATTER_MANIFEST,
};
