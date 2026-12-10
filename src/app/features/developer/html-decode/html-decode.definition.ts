import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const HTML_DECODE_DEFINITION: ToolDefinition = {
  "id": "html-decode",
  "name": "HTML Decodificador",
  "shortDescription": "HTML Decodificador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "HTML Decodificador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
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
  "operationId": "html-decode",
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
    "decode",
    "html decoder",
    "developer"
  ],
  "sampleInput": "<h1>Fluxen</h1><p>Suite <strong>local</strong> de herramientas.</p>"
};

export const HTML_DECODE_MANIFEST: FeatureManifest = {
  id: 'html-decode',
  title: "HTML Decodificador",
  shortDescription: "HTML Decodificador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/html-decode',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./html-decode.component').then((m) => m.HtmlDecodeComponent),
};

export const HTML_DECODE_FEATURE: FeatureEntry = {
  definition: HTML_DECODE_DEFINITION,
  manifest: HTML_DECODE_MANIFEST,
};
