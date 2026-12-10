import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const HTML_PLAYGROUND_DEFINITION: ToolDefinition = {
  "id": "html-playground",
  "name": "HTML / CSS / JS Laboratorio",
  "shortDescription": "HTML / CSS / JS Laboratorio: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "HTML / CSS / JS Laboratorio: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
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
  "operationId": "html-playground",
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
    "html",
    "playground",
    "html / css / js playground",
    "developer"
  ],
  "sampleInput": "<h1>Fluxen</h1><p>Suite <strong>local</strong> de herramientas.</p>"
};

export const HTML_PLAYGROUND_MANIFEST: FeatureManifest = {
  id: 'html-playground',
  title: "HTML / CSS / JS Laboratorio",
  shortDescription: "HTML / CSS / JS Laboratorio: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'playground',
  route: 'tool/html-playground',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./html-playground.component').then((m) => m.HtmlPlaygroundComponent),
};

export const HTML_PLAYGROUND_FEATURE: FeatureEntry = {
  definition: HTML_PLAYGROUND_DEFINITION,
  manifest: HTML_PLAYGROUND_MANIFEST,
};
