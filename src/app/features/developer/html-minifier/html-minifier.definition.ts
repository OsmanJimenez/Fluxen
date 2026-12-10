import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const HTML_MINIFIER_DEFINITION: ToolDefinition = {
  "id": "html-minifier",
  "name": "HTML Minificador",
  "shortDescription": "HTML Minificador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "HTML Minificador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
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
  "operationId": "html-minifier",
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
    "minifier",
    "html minifier",
    "developer"
  ],
  "sampleInput": "<h1>Fluxen</h1><p>Suite <strong>local</strong> de herramientas.</p>"
};

export const HTML_MINIFIER_MANIFEST: FeatureManifest = {
  id: 'html-minifier',
  title: "HTML Minificador",
  shortDescription: "HTML Minificador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/html-minifier',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./html-minifier.component').then((m) => m.HtmlMinifierComponent),
};

export const HTML_MINIFIER_FEATURE: FeatureEntry = {
  definition: HTML_MINIFIER_DEFINITION,
  manifest: HTML_MINIFIER_MANIFEST,
};
